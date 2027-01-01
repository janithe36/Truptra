import { createHash } from "node:crypto";

export interface RateLimitResult {
  allowed: boolean;
  configured: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

const WINDOW_SECONDS = 60;
const MAX_REQUESTS_PER_WINDOW = 5;

function hashIp(ip: string): string {
  return createHash("sha256").update(`truptra-rl:${ip}`).digest("hex").slice(0, 24);
}

export interface IdempotencyClaimResult {
  claimed: boolean;
  existingReferenceId?: string;
}

const IDEMPOTENCY_TTL_SECONDS = 24 * 60 * 60;

/**
 * Serverless-safe idempotency claim using Upstash Redis SET key value NX EX 86400.
 * Returns null if Upstash is unconfigured (caller may fall back to bounded in-memory dedupe).
 */
export async function claimIdempotencyKeyRedis(
  idempotencyKey: string,
  referenceId: string,
): Promise<IdempotencyClaimResult | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token || !idempotencyKey) return null;

  const redisKey = `idem:leads:${hashIp(idempotencyKey)}`;
  const baseUrl = url.replace(/\/$/, "");

  try {
    const setRes = await fetch(`${baseUrl}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["SET", redisKey, referenceId, "EX", String(IDEMPOTENCY_TTL_SECONDS), "NX"],
      ]),
      cache: "no-store",
    });

    if (!setRes.ok) return null;
    const setJson = (await setRes.json()) as Array<{ result?: string | null }>;
    if (setJson[0]?.result === "OK") {
      return { claimed: true };
    }

    const getRes = await fetch(`${baseUrl}/get/${encodeURIComponent(redisKey)}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (getRes.ok) {
      const getJson = (await getRes.json()) as { result?: string | null };
      if (typeof getJson.result === "string" && getJson.result.length > 0) {
        return { claimed: false, existingReferenceId: getJson.result };
      }
    }
    return { claimed: false };
  } catch {
    return null;
  }
}

export async function releaseIdempotencyKeyRedis(idempotencyKey: string): Promise<void> {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token || !idempotencyKey) return;

  const redisKey = `idem:leads:${hashIp(idempotencyKey)}`;
  try {
    await fetch(`${url.replace(/\/$/, "")}/del/${encodeURIComponent(redisKey)}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
  } catch {
    // Non-fatal cleanup
  }
}

/**
 * Sliding-window IP rate limiter backed by Upstash Redis REST API (5 req / min / IP).
 * Never silently simulates protection in production if credentials are missing.
 */
export async function checkRateLimit(clientIp: string): Promise<RateLimitResult> {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (!url || !token) {
    return {
      allowed: false,
      configured: false,
      remaining: 0,
      retryAfterSeconds: WINDOW_SECONDS,
    };
  }

  const nowMs = Date.now();
  const windowStartMs = nowMs - WINDOW_SECONDS * 1000;
  const key = `rl:leads:${hashIp(clientIp || "unknown")}`;
  const member = `${nowMs}:${Math.random().toString(36).slice(2, 10)}`;

  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["ZREMRANGEBYSCORE", key, "0", String(windowStartMs)],
        ["ZADD", key, String(nowMs), member],
        ["ZCARD", key],
        ["EXPIRE", key, String(WINDOW_SECONDS + 5)],
      ]),
      cache: "no-store",
    });

    if (!res.ok) {
      return {
        allowed: false,
        configured: true,
        remaining: 0,
        retryAfterSeconds: WINDOW_SECONDS,
      };
    }

    const data = (await res.json()) as Array<{ result?: number | string }>;
    const countRaw = data[2]?.result;
    const count = typeof countRaw === "number" ? countRaw : Number(countRaw ?? 0);
    const allowed = Number.isFinite(count) && count <= MAX_REQUESTS_PER_WINDOW;

    return {
      allowed,
      configured: true,
      remaining: allowed ? Math.max(0, MAX_REQUESTS_PER_WINDOW - count) : 0,
      retryAfterSeconds: allowed ? 0 : WINDOW_SECONDS,
    };
  } catch {
    return {
      allowed: false,
      configured: true,
      remaining: 0,
      retryAfterSeconds: WINDOW_SECONDS,
    };
  }
}
