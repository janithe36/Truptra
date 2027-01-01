# Truptra Marketing Website — Launch Cutover Guide (`apps/marketing/`)

Concise founder checklist for moving from the temporary GitHub Pages preview to production **Vercel Pro (`bom1` Mumbai)** hosting.

> **Important:** Vercel **Hobby** prohibits commercial business websites. Use **Vercel Pro** (or equivalent commercial Node/Edge hosting) before launching publicly.

---

## 1. Import Into Vercel (Mumbai Edge `bom1`)

1. Sign in to Vercel → **Add New → Project** → select `janithe36/Truptra`.
2. Set **Root Directory** to `apps/marketing`.
3. Confirm [vercel.json](file:///c:/Users/acer/Downloads/Truptra/apps/marketing/vercel.json) settings are detected:
   - Framework: `Next.js`
   - Regions: `bom1` (Mumbai)
   - Install Command: `pnpm install --frozen-lockfile`
   - Build Command: `pnpm --filter @truptra/marketing build`
4. Attach your verified domain (`www.[DOMAIN]`, with apex 301 redirecting to `www`). Put Cloudflare DNS/WAF in front if desired.

## 2. Environment Variables (Copy-Paste Keys)

Set **Staging/Preview** and **Production** values separately in **Vercel → Settings → Environment Variables** (never commit `.env.local`):

```env
# Public client variables
NEXT_PUBLIC_SITE_URL=https://www.<your-domain>
NEXT_PUBLIC_BRAND_NAME=Truptra
NEXT_PUBLIC_ENV=production           # Keep "staging" on Preview deployments so crawlers stay blocked!
NEXT_PUBLIC_WHATSAPP_E164=+91<10-digit-number>
NEXT_PUBLIC_TURNSTILE_SITE_KEY=<cloudflare-turnstile-site-key>
NEXT_PUBLIC_CAL_EMBED_URL=           # Optional: https://app.cal.com/<handle>/15min

# Server-only secrets (NEVER prefix with NEXT_PUBLIC_)
TURNSTILE_SECRET_KEY=<cloudflare-turnstile-secret-key>
UPSTASH_REDIS_REST_URL=<upstash-rest-url>
UPSTASH_REDIS_REST_TOKEN=<upstash-rest-token>
RESEND_API_KEY=<resend-api-key>
LEADS_FROM_EMAIL=hello@<verified-domain>
LEADS_TO_EMAIL=<founder-inbox>
LEADS_WEBHOOK_URL=                   # Optional: HTTPS CRM / Sheets sink
LEADS_WEBHOOK_SECRET=                # Optional: HMAC-SHA256 signing secret
CSP_REPORT_ONLY=true                 # Flip to "false" after staging CSP verification!
```

Provider prerequisites before enabling production traffic:
- **Resend:** Verify sending domain DNS records (`SPF`, `DKIM`, `DMARC`).
- **Cloudflare Turnstile:** Allowlist exact staging and production hostnames.
- **Upstash Redis:** Confirm REST database is live in `ap-south-1` (Mumbai) or nearest region.

## 3. Staging Smoke Test

1. Deploy `phase-6-release` as a **Vercel Preview** with `NEXT_PUBLIC_ENV=staging` and `CSP_REPORT_ONLY=true`.
2. Confirm `/robots.txt` returns `Disallow: /` and HTTP headers include `X-Robots-Tag: noindex, nofollow`.
3. Open `/contact` and `/demo` in Chrome DevTools Console → verify **0 CSP violation reports**.
4. Submit **1 real test lead** on `/contact?intent=pilot` → confirm:
   - HTTP `201` with `TRP-...` reference ID
   - Founder `[PILOT]` alert arrives in `LEADS_TO_EMAIL`
   - Confirmation email arrives in applicant inbox
   - Optional webhook receives valid `X-Truptra-Signature`
5. Flip `CSP_REPORT_ONLY=false` on Production and verify enforcing `Content-Security-Policy` still yields **0 console errors**.

## 4. Retire Temporary GitHub Pages & Merge to `main`

Pre-launch clearance checklist (complete before announcing publicly):
- Manual **IP India (`tmrsearch.ipindia.gov.in`)** & **MCA V3** clearance for **Truptra** (Classes 9, 42, 35, 43) and Indian **legal counsel review** of `/privacy`, `/terms`, and `/cookies`.
- Update legal entity, domain, emails, WhatsApp, and pilot placeholders inside [site.ts](file:///c:/Users/acer/Downloads/Truptra/apps/marketing/src/config/site.ts) (and update `poweredBy.saasUrl` in [restaurant-config.json](file:///c:/Users/acer/Downloads/Truptra/apps/restaurant-demo/src/config/restaurant-config.json) once the production domain is live).

Post-Vercel cutover steps:
1. **Step 1 immediately after Vercel cutover:** Remove or disable `.github/workflows/deploy-pages.yml` (static export is incompatible with `POST /api/leads`, `middleware.ts`, and Edge `opengraph-image.tsx`).
2. Review & merge PR `phase-6-release` → `main` once `.github/workflows/ci-marketing.yml` passes green.
3. Spot-check the live production URL on a **real Android 4G phone** and **iPhone Safari** (scroll thali, sticky card deck, 8-module sandbox, modal/drawer bottom sheets, and `/contact` form).
