# 11 Technical Architecture

> Source: Truptra Marketing Website Blueprint (uploaded DOCX). Brand-name override: Truptra, based on the uploaded final Antigravity prompt. Research date stated by source: December 29, 2026. Re-verify time-sensitive claims before publication.

### Core Stack Selection & Engineering Rationale

To stay unified with Truptra's planned TypeScript monorepo (Next.js 15, React 19, TypeScript strict, Tailwind CSS, shadcn/ui) while delivering fast mobile performance over Indian 4G networks, the marketing website uses Next.js 15 (App Router) with React 19 Server Components by default, TypeScript 5.x ("strict": true, "noUncheckedIndexedAccess": true, "noImplicitAny": true), Tailwind CSS v4 (@theme semantic tokens), and shadcn/ui built on Radix UI accessible primitives. Client state is minimized strictly to two leaf islands: a scoped Zustand store driving the 8-module interactive simulator, and Zod-validated forms paired with Cloudflare Turnstile (18KB privacy-first bot protection), Resend transactional emails, Upstash Redis IP rate limiting, and optional Cal.com embeds.

### Strict Three-Property Architectural Separation

A common early-stage mistake is bundling the public B2B marketing website, the authenticated multi-tenant POS/KDS web application, and consumer-facing restaurant storefront demos into a single shared Next.js deployment. Doing so inflates marketing JavaScript bundles, exposes auth cookies to marketing routes, risks Friday-night SaaS regressions during copy updates, and mixes B2B SaaS SEO with B2C restaurant food queries. Truptra strictly isolates three decoupled web properties—each sharing only a lightweight, brand-agnostic Design Tokens & UI Primitives foundation—connected exclusively by two explicit, loosely coupled external links: a future "Pilot Login" handoff from www.[DOMAIN] to app.[DOMAIN] once Phase 1 auth launches, and an optional "Demo Storefront" link to demo.[DOMAIN] if Category B restaurant websites are offered.

| Property | Subdomain | Repository Path | Hosting & Runtime | Auth & Cookies | Isolation Rationale |
| --- | --- | --- | --- | --- | --- |
| 1. B2B Marketing Website (This Build) | www.[DOMAIN] (apex 301 redirect) | apps/marketing/ | Vercel Pro (Mumbai Edge bom1) behind Cloudflare DNS/WAF | Zero auth cookies; Turnstile + Rate-Limited /api/leads | Keeps marketing bundle ≤130KB gzipped, protects LCP ≤ 1.8s, and enables zero-risk daily marketing deploys. |
| 2. Multi-Tenant Restaurant OS SaaS (Phases 1–4) | app.[DOMAIN] + api.[DOMAIN] | apps/web/ + apps/api/ | AWS Mumbai (ap-south-1) ECS Fargate + RDS PostgreSQL 16 RLS + Redis 7 | Staff JWT + Guest Signed QR HttpOnly Cookie | Hard financial & multi-tenant security boundary; marketing changes can never disturb live restaurant billing or KDS websockets. |
| 3. Optional Restaurant Demo Storefront (Category B) | demo.[DOMAIN] | apps/restaurant-demo/ (Phase 3/4 optional) | Isolated Edge CDN (noindex in demo mode) | None (or isolated demo session) | Prevents consumer food SEO keywords from competing with B2B POS keywords on www.[DOMAIN]. |

### Marketing App Directory Structure & Component Hierarchy

| Path (apps/marketing/...) | Role & Responsibility | Rendering Boundary |
| --- | --- | --- |
| src/app/layout.tsx, globals.css | Root metadata, next/font WOFF2 loading, Tailwind v4 @theme tokens, SiteHeader, SiteFooter (NO motion import!) | Server Component |
| src/app/page.tsx + 9 inner routes | /, /product, /demo, /pricing, /for-restaurants, /about, /contact, /privacy, /terms, /cookies | Static SSG / Server Components |
| src/app/api/leads/route.ts | Hardened POST handler: Zod validation, Upstash IP rate limit (5/min), Turnstile siteverify, honeypot check, Resend email + optional Webhook/DB sink | Node/Edge Route Handler |
| src/app/sitemap.ts, robots.ts, opengraph-image.tsx | Automated XML sitemap, environment-aware robots.txt (noindex on staging), dynamic 1200×630 OG PNG | Server / Edge Route |
| src/config/site.ts, navigation.ts, pricing.ts | Single source of truth for Truptra, [DOMAIN], WhatsApp E.164, placeholders, links, and indicative INR tiers | Shared Pure TS |
| src/data/modules.ts, faqs.ts, demo-seed.ts | Honest 24-item readiness registry, shared FAQ/JSON-LD dataset, and deterministic integer-paise "Zaika Spice Kitchen" seed | Shared Pure TS |
| src/components/ui/* & layout/* & sections/* | All 13 brand-agnostic Radix/shadcn primitives (Button, Badge, Card, Tabs, Accordion, Dialog, DietaryMarker, etc.), Header, Footer, static page sections | Server Components (leaf Radix controls "use client") |
| src/components/demo/* | DemoStoreProvider.tsx (Zustand), HeroLiveTableSyncWidget.tsx, SandboxShell.tsx, plus 8 isolated module simulators (PosBillingSim, FloorMapSim, QrOrderingSim, KdsBoardSim, WaiterAppSim, AnalyticsSim, CrmLoyaltySim, InventorySim) | Lazy-Loaded Client Islands ("use client") |
| src/components/forms/LeadCaptureForm.tsx | Intent-switched Demo/Pilot/Inquiry form with Turnstile widget, duplicate-submit guard, real error/retry UI, and WhatsApp fallback | Client Island ("use client") |
| src/lib/money.ts, schemas.ts, turnstile.ts, rate-limit.ts, leads-dispatcher.ts | Integer-paise INR/GST math (0 floats), shared Zod schemas, server Turnstile verification, Upstash limiter, Resend + Webhook dispatcher | Pure TS / Server Utilities |
| tests/unit/* & tests/e2e/* | Vitest unit tests (money.ts, schemas.ts) and Playwright + @axe-core/playwright E2E, responsive, and accessibility specs | CI Verification |

### Environment Variables, Security Headers & Deployment

All secrets live strictly in hosting environment settings (never committed .env files; template documented in .env.example). Public client variables are limited to NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_BRAND_NAME, NEXT_PUBLIC_WHATSAPP_E164, NEXT_PUBLIC_TURNSTILE_SITE_KEY, NEXT_PUBLIC_CAL_EMBED_URL, and NEXT_PUBLIC_ENV. Server-only secrets include TURNSTILE_SECRET_KEY, RESEND_API_KEY, LEADS_TO_EMAIL, LEADS_FROM_EMAIL, LEADS_WEBHOOK_URL, LEADS_WEBHOOK_SECRET, UPSTASH_REDIS_REST_URL, and UPSTASH_REDIS_REST_TOKEN.

Security headers configured in next.config.ts and middleware.ts enforce HTTPS via Strict-Transport-Security: max-age=63072000; includeSubDomains; preload, X-Content-Type-Options: nosniff, X-Frame-Options: DENY, Referrer-Policy: strict-origin-when-cross-origin, and restrictive Permissions-Policy. For Content-Security-Policy (CSP), apply a static allowlisted CSP on cached marketing routes (preserving static CDN speed) and per-request nonce + 'strict-dynamic' on interactive form routes (/contact, /demo), allowlisting only 'self', challenges.cloudflare.com, and app.cal.com (if enabled)—verifying via Content-Security-Policy-Report-Only in staging before strict enforcement. Production hosts on Vercel Pro (note: Vercel Hobby prohibits commercial business websites) pinned to Mumbai (bom1) with automatic X-Robots-Tag: noindex, nofollow on staging/preview builds.
