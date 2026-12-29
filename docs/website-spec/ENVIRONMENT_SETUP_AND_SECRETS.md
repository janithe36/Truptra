# Environment Setup and Secrets Register

This is an implementation handoff, not a place to store actual credentials. Antigravity should create a `.env.example` using these names and read the real values from local `.env.local` / hosting environment settings. Never commit real secrets.

## Proposed environment variables

| Variable | Public or secret | Required when | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public | Production/staging | Canonical marketing-site origin. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Public | Lead forms enabled | Cloudflare Turnstile widget key. |
| `CLOUDFLARE_TURNSTILE_SECRET_KEY` | Secret | Lead forms enabled | Server-side Turnstile verification. |
| `UPSTASH_REDIS_REST_URL` | Secret/config | Lead-form rate limiting enabled | Upstash REST endpoint. |
| `UPSTASH_REDIS_REST_TOKEN` | Secret | Lead-form rate limiting enabled | Upstash REST token. |
| `RESEND_API_KEY` | Secret | Email delivery enabled | Resend API credential. |
| `LEADS_FROM_EMAIL` | Config | Email delivery enabled | Verified sender address. |
| `LEADS_TO_EMAIL` | Config | Email delivery enabled | Founder/team lead recipient. |
| `LEADS_WEBHOOK_URL` | Secret/config | Optional persistence configured | Private webhook destination for lead storage/CRM. |
| `LEADS_WEBHOOK_SECRET` | Secret | Webhook signature enabled | HMAC/signature secret for outbound webhook. |
| `NEXT_PUBLIC_WHATSAPP_E164` | Public | WhatsApp fallback enabled | Confirmed business WhatsApp number in international format. |
| `NEXT_PUBLIC_CALCOM_URL` | Public | Demo scheduling enabled | Cal.com public booking URL. |

These names are proposed for consistency; Antigravity must keep code, `.env.example`, and this register synchronized. Do not expose secret values through `NEXT_PUBLIC_*`.

## Provider setup checklist

- [ ] Create Cloudflare Turnstile site and secret keys for the exact production/staging hostnames.
- [ ] Create Upstash Redis database and configure REST URL/token; test rate limiting.
- [ ] Verify the sending domain in Resend; configure SPF, DKIM and DMARC.
- [ ] Decide where leads are durably stored (database or secured webhook) and test delivery.
- [ ] Confirm business WhatsApp number and approved message/click-to-chat destination.
- [ ] Confirm Cal.com URL and whether embedding is enabled.
- [ ] Set staging and production environment values separately.
- [ ] Add all local secret files to `.gitignore`; verify no secret is committed.
- [ ] Test missing-key behaviour: form must show an honest unavailable/error state, never fake success.

## Local developer setup

1. Copy `.env.example` to `.env.local`.
2. Populate values only from accounts controlled by the business.
3. Start with provider integrations disabled or in test mode until credentials are ready.
4. Run typecheck, lint, unit tests and the lead API tests.
5. Confirm staging does not index and production metadata uses the final approved domain.

## Security rules

- Never commit `.env.local`, tokens, API keys, webhook secrets or private service credentials.
- Never put Resend, Upstash, Turnstile secret or webhook credentials in browser code.
- Validate all lead payloads on the server; client validation is only for usability.
- Do not log full lead payloads, phone numbers or tokens unnecessarily.
- Rotate any credential accidentally committed or exposed.
