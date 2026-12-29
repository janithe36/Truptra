# ANTIGRAVITY AI — FINAL MASTER BUILD PROMPT: TRUPTRA MARKETING WEBSITE

## 1. BRAND IDENTITY & PROJECT SCOPE

Act as a Principal Frontend Architect, Design Systems Engineer, and QA Lead. Implement the production-grade **Category A B2B SaaS marketing website** for **Truptra** — an India-first Restaurant Operating System SaaS startup — inside `apps/marketing/`, strictly following the specification package in `docs/website-spec/` (and cross-referencing the existing product engineering documentation folder for verified module readiness).

**Brand Configuration (Working Brand for This Build; Legal Clearance Pending):**

- **Brand Name:** `Truptra` (pronounced `TRUP-traa`, inspired by *Trupti* + *-tra*). Use `Truptra` as the provisional working brand for this build. Replace customer-facing `[BRAND_NAME]` placeholders with `Truptra`; do not make trademark-availability claims.
- **Trademark Hygiene:** Display `Truptra` cleanly **without** a `®` symbol (official IP India / MCA registration is pending). Keep `Truptra` and all remaining unconfirmed business placeholders (`[LEGAL_ENTITY_NAME]`, `[DOMAIN]`, `[CONTACT_EMAIL]`, `[SUPPORT_EMAIL]`, `[WHATSAPP_E164]`, `[PILOT_CITY_TBD]`, `[PILOT_COHORT_LIMIT]`, `[PILOT_OFFER_TERMS_TBD]`) centralized in `src/config/site.ts` so legal, domain, or brand edits require updating only `src/config/site.ts` and `src/app/globals.css`.

**Strict Scope Boundaries:**

- Build **ONLY** the Category A B2B SaaS marketing website inside `apps/marketing/`.
- **Do NOT** build the multi-tenant NestJS Restaurant OS backend (`app.[domain]`).
- **Do NOT** mix Category B consumer-facing restaurant storefront pages (`OPTIONAL_RESTAURANT_DEMO_WEBSITE_SPEC.md`) into the Truptra SaaS marketing website.

## 2. MANDATORY PRE-READ & REPOSITORY INSPECTION (EXECUTE FIRST)

Before creating or editing **any** file:

1. Inspect the existing repository layout, `package.json`, git status, and any existing code to preserve working functionality and avoid unnecessary rewrites.
2. Read all specification documents inside `docs/website-spec/` (Files 00–17 plus the separate optional restaurant demo spec). Inspect the repository for the product engineering source documents (`PRODUCT_REQUIREMENTS.md`, `IMPLEMENTATION_ROADMAP.md`, `DESIGN_SYSTEM.md`, `PAYMENTS_AND_BILLING.md`, `SECURITY_AND_PRIVACY.md`, `AGENTS.md`, and `VIDEO_REFERENCE_ANALYSIS.md`). If any expected source document or the existing product engineering documentation folder is absent, explicitly report it as unavailable and do not invent its contents. Use the uploaded website specs as the source of truth for marketing-site requirements.
3. Output a concise Repository Inspection Summary and Phase 1 Plan before writing code.

## 3. NON-NEGOTIABLE ENGINEERING & HONESTY RULES (VIOLATION = PHASE FAILURE)

1. **Zero Fabricated Proof:** NEVER invent restaurant logos, customer testimonials, active outlet counts, diner counts, star ratings, G2 badges, case studies, revenue-lift percentages, awards, or ISO/SOC/PCI certifications.
2. **Honest Readiness Badges Everywhere:** Every feature MUST display its verified build status per File 03 (`Available Now`, `Core MVP · Phase 1`, `Planned · Phase 2/3`, or `Roadmap · Phase 4`). Never imply unbuilt Phase 2–4 capabilities or direct Swiggy/Zomato aggregator integrations are live today. Explicitly state that Swiggy/Zomato direct sync is on the Phase 4+ roadmap.
3. **Human-First Dine-In Positioning:** Always present QR ordering as **optional and zero-login** (no forced diner phone numbers to view menus; printed menus and the 3-tap Waiter App remain co-equal workflows).
4. **Unmistakable Simulation Disclaimers:** The Hero live-sync widget and all 8 interactive simulator modules on `/` and `/demo` MUST render a persistent, non-dismissible `INTERACTIVE SIMULATION · SAMPLE DATA ("Zaika Spice Kitchen")` banner and a working `Reset Demo` button.
5. **Zero Fake Forms or Dead Controls:** NEVER wire any button to `() => {}`, `console.log()`, or `setTimeout` fake success states. Do NOT render a dead `Sign In` button while `app.[domain]` is unbuilt. Every lead form MUST hit a real `POST /api/leads` route handler enforcing Zod validation, Cloudflare Turnstile `siteverify`, Upstash Redis IP rate limiting (`5 req/min/IP`), honeypot spam filtering, and real Resend email + optional webhook persistence — rendering honest inline error/retry states plus a direct WhatsApp fallback on failure.
6. **Zero Floating-Point Currency Math:** All simulated POS, QR, split-bill, and Pricing-page INR/GST math MUST run in **integer paise** inside `src/lib/money.ts` (`₹1.00 = 100 paise`) and render with `font-variant-numeric: tabular-nums`. Keep voluntary service charge **OFF by default** in POS billing simulations, and on `/pricing` explicitly display both pre-GST and `+ 18% GST` totals (explaining honestly that standalone 5%-GST Indian restaurants cannot claim Input Tax Credit on SaaS GST).
7. **Approved Design System (No Unnecessary Redesign):** Implement File 07 verbatim using Tailwind CSS v4 `@theme` semantic tokens in `src/app/globals.css`:
   - **Light Surfaces:** Canvas `#FAF9F7`, Surface `#FFFFFF`, Subtle `#F3F1ED`, Hairline `#E5E2DC`, Strong Border `#C7C2B8`.
   - **Text:** Primary `#171717`, Secondary `#525252`, Muted `#6B6B6B` (never lighter).
   - **Brand Accents:** Primary `#C94A16`, Hover `#A93B0E`, Soft Tint `#FFF3ED`.
   - **Status Tokens:** Success `#15803D`, Warning `#B45309`, Danger `#B91C1C`, Info `#1D4ED8` (always paired with explicit icon + text labels).
   - **KDS / Trust Dark Mode:** Canvas `#0C0D10`, Surface `#16181D`, Border `#2A2D35`, Text `#F5F5F7`.
   - **Typography (`next/font/google` with `display: 'swap'`):** `Plus Jakarta Sans` (headings), `Inter` (body & crisp `₹`), `JetBrains Mono` (timers, invoice IDs, technical badges).
   - **Dietary Markers:** Inline FSSAI-aligned SVG squares (`VEG`, `NON_VEG`, `EGG`) + `Jain` pill.
8. **Tech Stack, Performance & Accessibility Targets:**
   - **Stack baseline from the approved specification:** Next.js 15 (App Router), React 19, TypeScript 5.x. Before scaffolding, inspect the repository and verify package/runtime compatibility. Do not silently upgrade or downgrade major versions; report any compatibility blocker and propose the smallest safe adjustment for approval. (`"strict": true`, `"noUncheckedIndexedAccess": true`, `"noImplicitAny": true`), Tailwind CSS v4, shadcn/ui (Radix UI primitives), Zustand (scoped strictly to the 8-module simulator), Zod, `lucide-react`.
   - **Bundle & Motion Discipline:** React Server Components by default; push `"use client"` strictly to small leaf islands. NEVER import `motion/react` in `layout.tsx`. Dynamically import the below-fold 8-module sandbox (`next/dynamic`) and use `LazyMotion` + `domAnimation`. Animate ONLY compositor-friendly `transform` and `opacity`. Wrap motion islands in `<MotionConfig reducedMotion="user">` plus CSS `@media (prefers-reduced-motion: reduce)`.
   - **Hard Release Budgets:** Responsive across `360px`, `390px`, `768px`, `1024px`, and `1440px+` (zero horizontal overflow down to `320px`; `≥44×44px` mobile touch targets; `52px` KDS touch buttons); WCAG 2.1/2.2 AA (`≥4.5:1` contrast, `0` Critical/Serious `@axe-core/playwright` violations); Mobile Lighthouse Perf `≥92`, A11y `≥98`, Best Practices `≥95`, SEO `100`, `LCP ≤ 1.8s`, `CLS ≤ 0.02`, `INP ≤ 120ms`, `TTFB ≤ 300ms`, initial JS `≤130KB` gzipped.

## 4. REQUIRED ROUTES & CROSS-SYNCHRONIZED INTERACTIVE SANDBOX

Build all **10 Launch-Essential Routes** cleanly (no thin placeholders):

- `/` — Homepage (all 11 sections from File 05: Sticky Header, Split Hero + Table 05 Live Sync Widget, 4-Card Dine-In Friction Strip, Flagship 8-Module Interactive Simulator, 3-Persona Workflow + Human-First Guarantee, Honest 4-Phase Readiness Board, 4-Format Fit Selector, Honest Structural Comparison Table, Indicative Pricing + Founding Pilot + 18% GST Clarity, Dark Engineering & DPDP Trust Strip, 8-Question FAQ + Final CTA Banner + Global Footer).
- `/product` — 7 dedicated surfaces deep dive with exact Phase 1–4 badges and BYOD hardware/thermal printer guide.
- `/demo` — Fullscreen 8-Module Interactive Sandbox (zero email/signup gate) + walkthrough form below.
- `/pricing` — Indicative pre-launch tiers (`Founding Pilot`, `Starter ₹999/mo*`, `Growth ₹1,799/mo*`, `Multi-Branch Scale ₹1,499/branch/mo*` min 3 branches), Monthly/Annual switch + **18% GST Outlay Toggle**, and transparent Razorpay & Meta WhatsApp India pass-through rate disclosure.
- `/for-restaurants` — 4 Indian format deep dives + candid "Honest Fit Checklist" (including cloud kitchen/Swiggy-Zomato Phase 4 disclosure).
- `/about` — Truptra mission, architectural pillars (`ap-south-1` Mumbai, PostgreSQL RLS, integer paise, DPDP-first), and 4-phase public roadmap.
- `/contact` — Intent-switched form (`Walkthrough` / `Founding Pilot` / `General Inquiry`), direct WhatsApp click-to-chat, and env-gated Cal.com embed.
- `/privacy`, `/terms`, `/cookies` — Plain-language Indian DPDP Act 2023 / Rules 2025 draft policies explicitly separating restaurant Data Fiduciary/FSSAI duties from Truptra's SaaS technology role, with a clear pre-counsel draft notice.

**8 Cross-Synchronized Simulator Modules (Shared Zustand Store + Deterministic `"Zaika Spice Kitchen"` Seed):**

1. **POS Billing** (`Core MVP · Phase 1`): Open tables + Walk-In, 5% standalone (`2.5% CGST + 2.5% SGST`) vs. 18% hotel specified premises (`9% + 9%`), proportional discounts (`>10%` triggers simulated Manager PIN modal), Equal & Mixed UPI+Cash split bills, optional post-tax tip, default service charge OFF, 80mm thermal invoice preview (`INV-2627-000214`) updating Analytics live.
2. **Table Floor Map** (`Core MVP · Phase 1`): `Main Hall` & `Garden Deck`, 10 tables `T1–T10`, live status states, slide-over Action Drawer (`Send Order to Kitchen`, `Resolve Water Call`, `Transfer T5 → T8`, `Mark Clean`).
3. **QR Ordering** (`Core MVP · Phase 1`): `375px` phone frame, zero login required, Veg/Jain/Category filters, dish customisation sheet (Half/Full, Spice, Exclusions `No Onion ₹0`, Add-ons `Extra Butter +₹30`, Allergens), live order submission syncing straight to KDS & Floor Map, live status tracker, `Call Waiter / Water / Bill`, Wi-Fi copy modal.
4. **Kitchen Display (KDS)** (`Core MVP · Phase 1`): High-contrast Dark Mode (`#0C0D10`), `ALL / TANDOOR / CURRY / DRINKS` station tabs, SLA timers (`<5m` green, `5–10m` amber, `>10m` red), `52px` action buttons (`Start Cooking → Mark Ready → Bump` + 10s `Recall`), and `86 Sold Out` toggle disabling items live inside QR Ordering.
5. **Waiter App** (`Core MVP · Phase 1`): `375px` one-handed phone frame, pinned live alerts strip (`Water Requested`, `Curry Ready`), acknowledge/resolve, 3-tap manual order entry firing into KDS, approval-gate toggle.
6. **Analytics** (`Core MVP Today · Phase 2 Deep`): Today's live KPIs incrementing when POS settles bills, hourly bar chart, payment mix, top dishes, void/discount audit log, GSTR-1 CSV column preview.
7. **CRM & Loyalty** (`Planned · Phase 2`): Sample guest profiles with DPDP opt-in consent timestamps, points ring (`160/200 pts`), WhatsApp win-back preview with transparent Meta India rate calculator (`₹0.8631/marketing msg + 18% GST`).
8. **Inventory** (`Roadmap · Phase 4 Preview`): ABC kitchen staples, simulated recipe auto-deduction, theoretical vs. actual food-cost variance alerts.

## 5. STRICT 6-PHASE EXECUTION PLAN (ONE PHASE AT A TIME)

Execute strictly ONE phase at a time. **STOP after every phase** and await my explicit approval before proceeding:

- **Phase 1 — Foundation, Tokens & Core UI Kit:** Scaffold `apps/marketing/`, author `src/config/site.ts` (branded `Truptra`), `navigation.ts`, `pricing.ts`, `src/app/globals.css` (`@theme` tokens), `src/lib/money.ts` + Vitest GST & split-bill unit tests, all 13 UI primitives (`Button`, `Badge`, `Card`, `SegmentedTabs`, `PricingCard`, `DeviceFrame`, `FormField`, `FaqAccordion`, `Modal/Drawer`, `ComparisonTable`, `AlertBanner`, `DietaryMarker`, `BrandLogo`), `SiteHeader`, `MobileNavDrawer`, and `SiteFooter`. *Exit Gate:* `pnpm typecheck`, `pnpm lint`, `pnpm test` pass 100%; contrast ≥4.5:1 verified; responsive Header/Footer clean from `360px` to `1440px+`.
- **Phase 2 — Homepage & Launch-Essential Inner Pages:** Build Homepage (`/` Sections 1–11 with simulator mount slot) and all 9 inner routes using honest Truptra copy from File 09 and properly licensed local AVIF/WebP imagery (with `public/images/LICENSE_LOG.md`) per File 10. *Exit Gate:* Clean `pnpm build`, zero broken internal links, zero horizontal overflow across all 5 breakpoints, 100% accurate readiness badges and placeholders.
- **Phase 3 — Cross-Synchronized 8-Module Interactive Sandbox:** Build `DemoStoreProvider.tsx` (Zustand + `src/data/demo-seed.ts`), `HeroLiveTableSyncWidget`, `SandboxShell` (persistent simulation banner + `Reset Demo`), and all 8 synchronized modules mounted lazily on `/` and fullscreen on `/demo`. *Exit Gate:* Playwright E2E passes full live cross-tab synchronization (QR Order → KDS & Floor Map; KDS Ready → QR Tracker & Waiter; KDS 86 Sold Out → QR Menu disabled; POS split GST settlement → Analytics live increment; `Reset Demo` restores seed).
- **Phase 4 — Connected Forms, Anti-Spam, SEO & Security Headers:** Build `LeadCaptureForm`, `POST /api/leads` (Zod + Cloudflare Turnstile `siteverify` + Upstash IP rate limit + honeypot + Resend + optional Webhook), env-gated Cal.com embed, WhatsApp deep links, Metadata API, `sitemap.ts`, `robots.ts` (`noindex` on staging), `opengraph-image.tsx`, JSON-LD (`Organization`, `WebSite`, `SoftwareApplication`, `FAQPage`, `BreadcrumbList` — NO `AggregateRating`), and CSP/HSTS/`X-Frame-Options: DENY` headers. *Exit Gate:* API & Playwright tests confirm `201` delivery, `400` validation errors, `403` bad Turnstile, silent honeypot drop, duplicate-submit guard, and `500` retry + WhatsApp fallback; JSON-LD validates cleanly.
- **Phase 5 — Compositor Motion, Mobile Polish & WCAG AA Hardening:** Add `LazyMotion` (`domAnimation`) micro-interactions strictly inside leaf Client Components per File 08, enforce `<MotionConfig reducedMotion="user">` + CSS reduced-motion kill-switch, verify focus traps and ARIA live regions, and verify explicit image aspect ratios (`CLS ≤ 0.02`). *Exit Gate:* `@axe-core/playwright` reports 0 Critical and 0 Serious violations across all 10 routes; full keyboard-only journey passes; initial JS `≤130KB` gzipped.
- **Phase 6 — Full QA Audit, Specification Reconciliation & Staging Readiness:** Run full Vitest + Playwright E2E + 5-viewport responsive suite + `@axe-core/playwright` + Mobile 4G Lighthouse CI + automated honesty grep (verifying zero `TABLEOS` leaks in user copy, zero `®` claims, zero fabricated metrics/testimonials, and zero dead handlers) per File 14. Reconcile the build point-by-point against Files 00–15.

## 6. MANDATORY PHASE-END REPORT FORMAT

After completing EVERY phase, **STOP** and report:

1. **Files Created / Modified** (exact paths).
2. **Verbatim Verification Outputs** (`pnpm typecheck`, `pnpm lint`, `pnpm test`, Playwright, axe-core, Lighthouse where applicable).
3. **Specification Compliance Checklist** (brand consistency for `Truptra`, zero fabricated proof, zero dead controls, readiness labels, responsive & A11y pass status).
4. **Honest Incomplete Items & Blockers** (explicitly list any unconfigured `.env` keys, pending domain/WhatsApp credentials, or skipped checks — never hide unfinished work).

Wait for my explicit approval before advancing to the next phase. Begin now with **Repository Inspection + Phase 1 Plan**. Do not begin implementation until you have printed the inspection summary and phase plan.

Just paste that into Antigravity AI, review its verification report at the end of Phase 1, and approve each phase one by one (`"Approved — proceed to Phase 2"`).
