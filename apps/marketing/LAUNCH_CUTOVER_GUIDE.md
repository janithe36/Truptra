# Ziyavo Launch Cutover Guide (Both Vercel `bom1` Projects)

Concise founder checklist for deploying **Project 1 (Ziyavo B2B SaaS Marketing Site)** and **Project 2 (Category B Restaurant Demo Storefront)** on **Vercel Pro (`bom1` Mumbai)** and retiring the legacy GitHub Pages workflow.

> **Commercial Hosting Note:** Vercel **Hobby** prohibits commercial business websites. Upgrade to **Vercel Pro** (or equivalent commercial Node/Edge hosting) before public launch.

---

## 1. Project 1 — Ziyavo SaaS Marketing Site (`apps/marketing`)

1. Vercel → **Add New → Project** → import this Git repo.
2. Set **Root Directory** to `apps/marketing` (settings in [vercel.json](file:///c:/Users/acer/Downloads/Truptra/apps/marketing/vercel.json) pin `"regions": ["bom1"]`, `pnpm install --frozen-lockfile`, `pnpm --filter @truptra/marketing build`).
3. Copy-paste Environment Variables (set **Preview/Staging** and **Production** separately):

```env
# Public client variables
NEXT_PUBLIC_SITE_URL=https://www.<your-ziyavo-domain>
NEXT_PUBLIC_BRAND_NAME=Ziyavo
NEXT_PUBLIC_LEGAL_ENTITY_NAME=Ziyavo (Early-Access Software Initiative — India)
NEXT_PUBLIC_FOUNDER_NAME=Ziyavo Founding Team (Pune, India)
NEXT_PUBLIC_CONTACT_EMAIL=hello@<your-ziyavo-domain>
NEXT_PUBLIC_SUPPORT_EMAIL=support@<your-ziyavo-domain>
NEXT_PUBLIC_GRIEVANCE_EMAIL=privacy@<your-ziyavo-domain>
NEXT_PUBLIC_ENV=production           # Keep "staging" on Preview deployments so crawlers stay blocked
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
LEADS_WEBHOOK_SECRET=                # Optional: HMAC-SHA256 signing secret (X-Ziyavo-Signature)
CSP_REPORT_ONLY=true                 # Verify 0 violations in staging, then flip to "false"
```

---

## 2. Project 2 — Category B Restaurant Demo (`apps/restaurant-demo`)

1. Vercel → **Add New → Project** → import the same Git repo as a **separate Vercel project**.
2. Set **Root Directory** to `apps/restaurant-demo` (settings in [vercel.json](file:///c:/Users/acer/Downloads/Truptra/apps/restaurant-demo/vercel.json) pin `"regions": ["bom1"]`, `pnpm --filter @truptra/restaurant-demo build`).
3. Set Environment Variables:

```env
# "true" = demo ribbon visible + robots noindex/nofollow + X-Robots-Tag header
# "false" = real client restaurant deployment (ribbon hidden, local SEO indexing enabled)
NEXT_PUBLIC_DEMO_MODE=true
NEXT_PUBLIC_ZIYAVO_SAAS_URL=https://www.<your-ziyavo-domain>/for-restaurants?ref=demo-footer
NEXT_PUBLIC_RESTAURANT_WHATSAPP_E164=   # Real client E.164 WhatsApp number
NEXT_PUBLIC_RESTAURANT_MAPS_URL=        # Real client Google Maps share link
```

To clone for a paying restaurant in **< 30 minutes**, edit only [restaurant-config.ts](file:///c:/Users/acer/Downloads/Truptra/apps/restaurant-demo/src/config/restaurant-config.ts), swap licensed photos under `apps/restaurant-demo/public/images/`, and set `NEXT_PUBLIC_DEMO_MODE=false`.

---

## 3. Cloudflare Turnstile, Resend & Smoke Testing

1. **Cloudflare Turnstile:** Allowlist **exact** hostnames (`your-site.vercel.app`, `www.<your-ziyavo-domain>`, and Preview domains if testing Turnstile on previews).
2. **Resend:** Verify sending domain DNS (`SPF`, `DKIM`, `DMARC`).
3. **Upstash Redis:** Confirm REST database is active (recommended `ap-south-1` Mumbai).
4. **Live Smoke Test (all 12 routes + headers + sitemap + `/api/leads` `400` probe):**
   ```bash
   node apps/marketing/scripts/verify-live.mjs https://your-site.vercel.app
   ```
5. Disable **Vercel Deployment Protection** on public production URLs (otherwise `verify-live.mjs` flags HTTP `401`/`403`).
6. Submit 1 real lead on `/contact?intent=pilot` → confirm HTTP `201` with `ZYV-...` reference ID, `[PILOT]` email arrival, and `X-Ziyavo-Signature` header if webhook is enabled. Flip `CSP_REPORT_ONLY=false` after verifying 0 console CSP errors.

---

## 4. Exact 3 Merge Commands (`feat/ziyavo-launch-ready` → `main`)

Legacy `.github/workflows/deploy-pages.yml` and `apps/marketing/public/.nojekyll` are already removed on `feat/ziyavo-launch-ready`. Once `verify-live.mjs` passes cleanly:

```bash
git fetch origin && git checkout main && git pull origin main
git merge --no-ff feat/ziyavo-launch-ready -m "chore(release): merge feat/ziyavo-launch-ready (Ziyavo rebrand, /pune, /tools/gst-calculator, Pages retirement)"
git push origin main
```

After merging, disable **GitHub → Settings → Pages** if you want the old static preview URL offline, then run `node apps/marketing/scripts/verify-live.mjs https://www.<your-ziyavo-domain>` one final time.
