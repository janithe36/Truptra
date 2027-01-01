import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/leads/route";

const VALID_PAYLOAD = {
  intent: "PILOT_APPLICATION",
  fullName: "Rohan Deshmukh",
  restaurantName: "Spice Route Kitchen",
  phone: "9876543210",
  email: "rohan@spiceroute.example",
  city: "Pune",
  outletCount: "1",
  format: "casual-dining",
  tableCount: "15-35",
  painPoints: ["Missed KOTs & station notes"],
  pilotReadiness: "within-30-days",
  consent: true,
  turnstileToken: "valid-test-token",
  idempotencyKey: "idem-test-1",
  website: "",
};

function makeRequest(body: unknown, ip = "203.0.113.10"): Request {
  return new Request("http://localhost:3000/api/leads", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": ip,
    },
    body: JSON.stringify(body),
  });
}

function setAllEnv() {
  process.env.UPSTASH_REDIS_REST_URL = "https://redis.example.upstash.io";
  process.env.UPSTASH_REDIS_REST_TOKEN = "upstash-test-token";
  process.env.TURNSTILE_SECRET_KEY = "turnstile-test-secret";
  process.env.RESEND_API_KEY = "re_test_key";
  process.env.LEADS_FROM_EMAIL = "noreply@truptra.example";
  process.env.LEADS_TO_EMAIL = "founders@truptra.example";
  process.env.LEADS_WEBHOOK_URL = "https://crm.example.com/hook";
  process.env.LEADS_WEBHOOK_SECRET = "webhook-secret-test";
}

function mockFetchHandlers(opts: {
  rateCount?: number;
  turnstileSuccess?: boolean;
  resendOk?: boolean;
  webhookOk?: boolean;
}) {
  const {
    rateCount = 1,
    turnstileSuccess = true,
    resendOk = true,
    webhookOk = true,
  } = opts;

  const spy = vi.spyOn(globalThis, "fetch").mockImplementation(async (input, init) => {
    const url = typeof input === "string" ? input : input.toString();

    if (url.includes("upstash.io/pipeline")) {
      const bodyText = typeof init?.body === "string" ? init.body : "";
      if (bodyText.includes('"SET"')) {
        return new Response(JSON.stringify([{ result: "OK" }]), { status: 200 });
      }
      return new Response(
        JSON.stringify([{ result: 0 }, { result: 1 }, { result: rateCount }, { result: 1 }]),
        { status: 200 },
      );
    }

    if (url.includes("upstash.io/del/")) {
      return new Response(JSON.stringify({ result: 1 }), { status: 200 });
    }

    if (url.includes("challenges.cloudflare.com/turnstile/v0/siteverify")) {
      return new Response(JSON.stringify({ success: turnstileSuccess }), { status: 200 });
    }

    if (url.includes("crm.example.com/hook")) {
      return new Response(JSON.stringify({ received: webhookOk }), {
        status: webhookOk ? 200 : 500,
      });
    }

    if (url.includes("api.resend.com/emails")) {
      return new Response(JSON.stringify({ id: "email-test-123" }), {
        status: resendOk ? 200 : 502,
      });
    }

    return new Response("Unexpected fetch URL", { status: 500 });
  });

  return spy;
}

describe("POST /api/leads integration", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    process.env = { ...originalEnv };
    setAllEnv();
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  it("returns 201 with referenceId and dispatches Resend + HMAC webhook on valid request", async () => {
    const fetchSpy = mockFetchHandlers({});
    const res = await POST(makeRequest(VALID_PAYLOAD));
    const json = (await res.json()) as { ok: boolean; referenceId: string; intent: string };

    expect(res.status).toBe(201);
    expect(json.ok).toBe(true);
    expect(json.referenceId).toMatch(/^TRP-\d{8}-[A-F0-9]{6}$/);
    expect(json.intent).toBe("PILOT_APPLICATION");

    const calls = fetchSpy.mock.calls.map(([u]) => String(u));
    expect(calls.some((u) => u.includes("upstash.io"))).toBe(true);
    expect(calls.some((u) => u.includes("siteverify"))).toBe(true);
    expect(calls.some((u) => u.includes("crm.example.com/hook"))).toBe(true);
    // Founder alert + applicant confirmation
    expect(calls.filter((u) => u.includes("api.resend.com/emails"))).toHaveLength(2);

    const webhookCall = fetchSpy.mock.calls.find(([u]) => String(u).includes("crm.example.com/hook"));
    const webhookHeaders = (webhookCall?.[1]?.headers ?? {}) as Record<string, string>;
    expect(webhookHeaders["X-Truptra-Signature"]).toMatch(/^sha256=[a-f0-9]{64}$/);
  });

  it("returns 400 on invalid Indian mobile phone", async () => {
    const fetchSpy = mockFetchHandlers({});
    const res = await POST(makeRequest({ ...VALID_PAYLOAD, phone: "12345" }));
    const json = (await res.json()) as { ok: boolean; fieldErrors?: Record<string, string> };

    expect(res.status).toBe(400);
    expect(json.ok).toBe(false);
    expect(json.fieldErrors?.phone).toBeTruthy();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("returns 400 on unchecked DPDP consent", async () => {
    const fetchSpy = mockFetchHandlers({});
    const res = await POST(makeRequest({ ...VALID_PAYLOAD, consent: false }));
    const json = (await res.json()) as { ok: boolean; fieldErrors?: Record<string, string> };

    expect(res.status).toBe(400);
    expect(json.ok).toBe(false);
    expect(json.fieldErrors?.consent).toBeTruthy();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("returns 403 on missing or invalid Turnstile token", async () => {
    mockFetchHandlers({ turnstileSuccess: false });
    const res = await POST(
      makeRequest({ ...VALID_PAYLOAD, idempotencyKey: "idem-bad-turnstile" }),
    );
    expect(res.status).toBe(403);

    const resMissing = await POST(
      makeRequest({ ...VALID_PAYLOAD, turnstileToken: "", idempotencyKey: "idem-no-token" }),
    );
    expect(resMissing.status).toBe(403);
  });

  it("returns 429 with Retry-After on rate-limit breach (>5 req/min/IP)", async () => {
    mockFetchHandlers({ rateCount: 6 });
    const res = await POST(
      makeRequest({ ...VALID_PAYLOAD, idempotencyKey: "idem-rl-1" }),
    );
    expect(res.status).toBe(429);
    expect(res.headers.get("Retry-After")).toBe("60");
  });

  it("silently drops honeypot spam with zero upstream calls or emails", async () => {
    const fetchSpy = mockFetchHandlers({});
    const res = await POST(
      makeRequest({ ...VALID_PAYLOAD, website: "https://spam-bot.invalid" }),
    );
    const json = (await res.json()) as { ok: boolean };

    expect(res.status).toBe(201);
    expect(json.ok).toBe(true);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("returns honest 500 when upstream Resend delivery fails", async () => {
    mockFetchHandlers({ resendOk: false });
    const res = await POST(
      makeRequest({ ...VALID_PAYLOAD, idempotencyKey: "idem-500-1" }),
    );
    const json = (await res.json()) as { ok: boolean; error: string };

    expect(res.status).toBe(500);
    expect(json.ok).toBe(false);
    expect(json.error).toMatch(/retry|WhatsApp/i);
  });

  it("fails closed with 503 when rate limiter credentials are unconfigured", async () => {
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
    const res = await POST(
      makeRequest({ ...VALID_PAYLOAD, idempotencyKey: "idem-503-1" }),
    );
    expect(res.status).toBe(503);
  });
});
