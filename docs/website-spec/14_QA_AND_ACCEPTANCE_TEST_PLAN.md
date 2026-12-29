# 14 Qa And Acceptance Test Plan

> Source: Truptra Marketing Website Blueprint (uploaded DOCX). Brand-name override: Truptra, based on the uploaded final Antigravity prompt. Research date stated by source: December 29, 2026. Re-verify time-sensitive claims before publication.

### Objective Pass/Fail QA Matrix

Every implementation phase ends with automated CI validation plus real-device checks across desktop browsers and a budget Android mobile viewport (360×800). Any P0 failure blocks progression to the next phase or production deployment.

| QA Domain | Automated / Manual Verification | Objective Pass Criteria (100% Required) | Severity |
| --- | --- | --- | --- |
| 1. Type Safety & Production Build | pnpm typecheck, pnpm lint, pnpm build | 0 TypeScript errors (strict: true), 0 ESLint errors, clean Next.js build, 0 broken internal routes. | P0 Blocker |
| 2. Integer-Paise GST & Pricing Math | Vitest (tests/unit/money.test.ts) | 100% pass on paise formatting, 5% (2.5%+2.5%) & 18% (9%+9%) GST splits, proportional discounts, deterministic split-bill remainders (sum(shares) === total), and pricing 18% GST calculator. | P0 Blocker |
| 3. 8-Module Interactive Sandbox E2E | Playwright (tests/e2e/sandbox.spec.ts) | QR Order appears live in KDS & Floor Map; KDS Start → Ready updates QR Tracker & Waiter queue; KDS 86 Sold Out disables dish in QR Menu; POS settlement updates Analytics net sales & order count; Reset Demo restores clean seed state. | P0 Blocker |
| 4. Connected Forms & Anti-Spam | Playwright + Route Handler Integration Tests | Valid POST returns 201 with referenceId and dispatches mock/sandbox email; invalid Indian phone returns 400 inline field error; missing/bad Turnstile returns 403; filled honeypot silently drops without emailing; double-click creates one record; simulated 500 shows real error + Retry + WhatsApp fallback (zero fake success). | P0 Blocker |
| 5. Responsive & Mobile Reflow | Playwright across 360px, 390px, 768px, 1024px, 1440px | Zero horizontal overflow (scrollWidth <= innerWidth) on every route at all 5 widths; all mobile controls ≥44×44px; zero clipped badges or overlapping headers. | P0 Blocker |
| 6. Accessibility (WCAG 2.1/2.2 AA) | @axe-core/playwright + Keyboard + Screen Reader | 0 Critical and 0 Serious axe-core violations across all 10 routes (including Dark KDS, Modals, and Forms); full Tab-only journey works; prefers-reduced-motion: reduce disables motion cleanly. | P0 Blocker |
| 7. Core Web Vitals & Performance | Lighthouse CI (Mobile 4G throttling) | Mobile Perf ≥92, A11y ≥98, Best Practices ≥95, SEO 100; LCP ≤ 1.8s, CLS ≤ 0.02, INP ≤ 120ms, TTFB ≤ 300ms; zero console errors or 404 asset requests. | P0 Blocker |
| 8. Honesty & Anti-Fabrication Audit | Automated regex grep + Human QA Sign-Off | Zero fabricated testimonials, customer logos, restaurant counts, star ratings, or ISO/SOC/PCI badges; every simulator displays Interactive Simulation · Sample Data; every module carries accurate Phase 1–4 readiness tags; zero lorem ipsum or dead handlers. | P0 Blocker |
| 9. SEO & Security Headers | Automated header curl + Rich Results validator | Unique <title>, <meta description>, canonical URL, valid /sitemap.xml, /robots.txt, valid JSON-LD (Organization, SoftwareApplication, FAQPage); HSTS, X-Frame-Options: DENY, nosniff, and CSP active; staging returns noindex. | P1 High |

The visual release scorecard below anchors both the 6-phase Antigravity execution gates and the hard quantitative speed and accessibility thresholds enforced prior to launch.

### Pre-Launch Production Checklist (Founder + Engineering Sign-Off)

Swap provisional placeholders (Truptra, [DOMAIN], [LEGAL_ENTITY_NAME], [CONTACT_EMAIL], [WHATSAPP_E164]) in src/config/site.ts only after formal trademark and domain clearance.

Configure production Cloudflare Turnstile keys, Resend verified domain (SPF, DKIM, DMARC), Upstash Redis rate-limit keys, and durable Lead Sink webhook in Vercel Pro production env vars.

Execute a live end-to-end form submission on the production domain and confirm founder email delivery plus lead persistence within 10 seconds.

Obtain Indian legal counsel approval on /privacy, /terms, and /cookies for DPDP Act 2023 & Rules 2025 compliance prior to paid onboarding.

Verify interactive 8-module simulator and mobile drawer ergonomics on at least one physical budget Android phone (≤₹15,000) over cellular 4G and one iPhone Safari browser.

Confirm production robots.txt allows indexing, staging returns noindex, and /sitemap.xml is submitted to Google Search Console.
