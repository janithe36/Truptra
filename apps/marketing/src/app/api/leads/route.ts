import { NextResponse } from "next/server";
import { formatZodFieldErrors, leadRequestSchema } from "@/lib/schemas";
import {
  checkRateLimit,
  claimIdempotencyKeyRedis,
  releaseIdempotencyKeyRedis,
} from "@/lib/rate-limit";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { dispatchLead, generateLeadReferenceId } from "@/lib/leads-dispatcher";

export const runtime = "nodejs";

/** Bounded in-memory idempotency cache preventing duplicate dispatches on double clicks. */
const IDEMPOTENCY_TTL_MS = 5 * 60 * 1000;
const idempotencyCache = new Map<string, { referenceId: string; expiresAt: number }>();

function pruneIdempotencyCache(now: number): void {
  if (idempotencyCache.size < 250) return;
  for (const [key, entry] of idempotencyCache.entries()) {
    if (entry.expiresAt <= now) idempotencyCache.delete(key);
  }
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  // Silent honeypot drop: never notify bots or trigger Turnstile/Resend/webhook
  if (
    rawBody &&
    typeof rawBody === "object" &&
    "website" in rawBody &&
    typeof (rawBody as { website?: unknown }).website === "string" &&
    (rawBody as { website: string }).website.trim().length > 0
  ) {
    return NextResponse.json(
      { ok: true, referenceId: "TRP-RECEIVED" },
      { status: 201 },
    );
  }

  const parsed = leadRequestSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please fix the highlighted fields and try again.",
        fieldErrors: formatZodFieldErrors(parsed.error),
      },
      { status: 400 },
    );
  }

  const clientIp = getClientIp(request);

  // 1. Sliding-window IP rate limit (5 req / min / IP via Upstash Redis)
  const rate = await checkRateLimit(clientIp);
  if (!rate.allowed) {
    if (!rate.configured) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Submission service is not fully configured on this environment yet. Please try again later or reach us on WhatsApp.",
        },
        { status: 503 },
      );
    }
    return NextResponse.json(
      {
        ok: false,
        error: "Too many submissions from your network. Please wait a minute and try again.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      },
    );
  }

  // 2. Server-side Cloudflare Turnstile verification (TURNSTILE_SECRET_KEY)
  const verification = await verifyTurnstileToken(parsed.data.turnstileToken, clientIp);
  if (!verification.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: verification.reason ?? "Security verification failed.",
      },
      { status: verification.status },
    );
  }

  // 3. Serverless-safe idempotency claim (Upstash Redis SET NX 24h TTL, in-memory fallback for local/unit tests)
  const now = Date.now();
  pruneIdempotencyCache(now);
  const idemKey = parsed.data.idempotencyKey;
  const referenceId = generateLeadReferenceId();
  let redisClaimed = false;

  if (idemKey) {
    const cached = idempotencyCache.get(idemKey);
    if (cached && cached.expiresAt > now) {
      return NextResponse.json(
        {
          ok: true,
          referenceId: cached.referenceId,
          intent: parsed.data.intent,
          deduplicated: true,
        },
        { status: 201 },
      );
    }

    const redisClaim = await claimIdempotencyKeyRedis(idemKey, referenceId);
    if (redisClaim !== null) {
      if (!redisClaim.claimed) {
        return NextResponse.json(
          {
            ok: true,
            referenceId: redisClaim.existingReferenceId ?? referenceId,
            intent: parsed.data.intent,
            deduplicated: true,
          },
          { status: 201 },
        );
      }
      redisClaimed = true;
    }
  }

  // 4. Real dispatch via Resend + optional HMAC-signed webhook
  try {
    await dispatchLead(parsed.data, referenceId);
    if (idemKey) {
      idempotencyCache.set(idemKey, {
        referenceId,
        expiresAt: now + IDEMPOTENCY_TTL_MS,
      });
    }
    return NextResponse.json(
      {
        ok: true,
        referenceId,
        intent: parsed.data.intent,
      },
      { status: 201 },
    );
  } catch (err) {
    // Allow retry if upstream delivery failed after claiming key
    if (redisClaimed && idemKey) {
      await releaseIdempotencyKeyRedis(idemKey);
    }
    const isConfigMissing =
      err instanceof Error && err.message === "EMAIL_NOT_CONFIGURED";
    return NextResponse.json(
      {
        ok: false,
        error: isConfigMissing
          ? "Email delivery is not configured on this environment yet. Please contact us via WhatsApp or retry later."
          : "We could not deliver your request right now. Please retry or message us on WhatsApp so nothing is lost.",
      },
      { status: isConfigMissing ? 503 : 500 },
    );
  }
}
