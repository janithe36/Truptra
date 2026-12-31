export interface TurnstileVerificationResult {
  ok: boolean;
  status: 200 | 403 | 503;
  reason?: string;
}

/**
 * Server-side Cloudflare Turnstile verification using canonical TURNSTILE_SECRET_KEY.
 * Fails closed: missing secret returns 503; missing/invalid token returns 403.
 */
export async function verifyTurnstileToken(
  token: string,
  clientIp?: string,
): Promise<TurnstileVerificationResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) {
    return {
      ok: false,
      status: 503,
      reason: "Security verification is not configured on this server yet.",
    };
  }

  const trimmed = token.trim();
  if (!trimmed) {
    return {
      ok: false,
      status: 403,
      reason: "Please complete the security verification check.",
    };
  }

  const body = new URLSearchParams({
    secret,
    response: trimmed,
  });
  if (clientIp && clientIp !== "unknown") {
    body.set("remoteip", clientIp);
  }

  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
        cache: "no-store",
      },
    );

    if (!res.ok) {
      return {
        ok: false,
        status: 503,
        reason: "Unable to verify security check right now. Please try again.",
      };
    }

    const json = (await res.json()) as { success?: boolean };
    if (json.success === true) {
      return { ok: true, status: 200 };
    }

    return {
      ok: false,
      status: 403,
      reason: "Security verification failed. Please refresh the check and try again.",
    };
  } catch {
    return {
      ok: false,
      status: 503,
      reason: "Security verification timed out. Please retry.",
    };
  }
}
