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
