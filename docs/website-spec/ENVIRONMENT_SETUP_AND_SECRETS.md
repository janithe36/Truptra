# Environment Setup and Secrets Register

This is an implementation handoff, not a place to store actual credentials. Copy `apps/marketing/.env.example` to `.env.local` and read real values from local `.env.local` or hosting environment settings (Vercel `bom1` / Cloudflare). Never commit real secrets.

## Canonical environment variables (synchronized with File 11 & `apps/marketing/.env.example`)

| Variable | Public or secret | Required when | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public | Production/staging | Canonical marketing-site origin (e.g. `https://www.example.in`). |
| `NEXT_PUBLIC_BRAND_NAME` | Public | Optional override | Display brand override (defaults to `Truptra` in `src/config/site.ts`). |
| `NEXT_PUBLIC_ENV` | Public | Production/staging | `production` enables indexing (`robots.ts` Allow + omits `X-Robots-Tag: noindex`); anything else blocks crawlers. |
| `NEXT_PUBLIC_WHATSAPP_E164` | Public | WhatsApp fallback enabled | Confirmed business WhatsApp number in E.164 format (e.g. `+919876543210`). |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Public | Lead forms enabled | Cloudflare Turnstile widget site key. |
| `NEXT_PUBLIC_CAL_EMBED_URL` | Public | Optional scheduling embed | Cal.com public booking URL (`https://app.cal.com/...`). Cleanly omitted if unset. |
| `TURNSTILE_SECRET_KEY` | Secret | Lead forms enabled | Server-side Cloudflare Turnstile `siteverify` secret key. |
| `UPSTASH_REDIS_REST_URL` | Secret/config | Rate limiting enabled | Upstash Redis REST endpoint (5 req / min / IP sliding window). |
| `UPSTASH_REDIS_REST_TOKEN` | Secret | Rate limiting enabled | Upstash Redis REST auth token. |
| `RESEND_API_KEY` | Secret | Email delivery enabled | Resend transactional email API credential. |
| `LEADS_FROM_EMAIL` | Config | Email delivery enabled | Verified Resend sender address (SPF/DKIM/DMARC verified). |
| `LEADS_TO_EMAIL` | Config | Email delivery enabled | Founder/team recipient email for `[PILOT]` / `[DEMO]` alerts. |
| `LEADS_WEBHOOK_URL` | Secret/config | Optional persistence | Private HTTPS webhook destination for CRM/DB/Sheets lead persistence. |
| `LEADS_WEBHOOK_SECRET` | Secret | Optional webhook HMAC | HMAC-SHA256 signing secret (`X-Truptra-Signature`) for outbound webhooks. |
| `CSP_REPORT_ONLY` | Config | Staging CSP verification | Set `true` to emit `Content-Security-Policy-Report-Only` instead of enforcing CSP. |

Do not expose secret values through `NEXT_PUBLIC_*`.

## Provider setup checklist

- [ ] Create Cloudflare Turnstile site and secret keys for the exact production/staging hostnames (`NEXT_PUBLIC_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY`).
- [ ] Create Upstash Redis database and configure `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN`.
- [ ] Verify the sending domain in Resend; configure SPF, DKIM, and DMARC (`RESEND_API_KEY`, `LEADS_FROM_EMAIL`, `LEADS_TO_EMAIL`).
- [ ] Optionally configure durable CRM/Sheets webhook sink (`LEADS_WEBHOOK_URL`, `LEADS_WEBHOOK_SECRET`).
- [ ] Confirm business WhatsApp number (`NEXT_PUBLIC_WHATSAPP_E164`).
- [ ] Confirm Cal.com booking link (`NEXT_PUBLIC_CAL_EMBED_URL`) if live slot embedding is desired.
- [ ] Set staging and production env values separately; verify `NEXT_PUBLIC_ENV=production` only on live prod domain.
- [ ] Verify missing-key behavior: forms return honest 500/503/403 errors and WhatsApp fallback — never fake success.

## Security rules

- Never commit `.env.local`, tokens, API keys, webhook secrets, or private credentials.
- Never put Resend, Upstash, `TURNSTILE_SECRET_KEY`, or webhook secrets in browser code.
- Validate all lead payloads on the server; client validation is only for usability.
- Do not log raw phone numbers, emails, or Turnstile tokens in server logs.
