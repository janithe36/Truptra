# 12 Seo Performance And Accessibility

> Source: Truptra Marketing Website Blueprint (uploaded DOCX). Brand-name override: Truptra, based on the uploaded final Antigravity prompt. Research date stated by source: December 29, 2026. Re-verify time-sensitive claims before publication.

### India-First B2B SaaS SEO Architecture

Launch v1 targets high-intent Indian dine-in commercial searches (restaurant operating system india, kitchen display system software india, qr table ordering with kds india, transparent restaurant pos pricing india, cafe floor management pos india) rather than competing head-on for ultra-broad terms dominated by Petpooja and Zoho on Day 1. Every route exports unique Next.js Metadata API title (50–60 chars), description (140–155 chars), canonical URL, OpenGraph, and Twitter tags. Validated JSON-LD structured data (Organization and WebSite globally; SoftwareApplication with applicationCategory: "BusinessApplication", operatingSystem: "Web, Android, iOS", and indicative INR offers on / and /product; FAQPage matching visible accordion answers verbatim on / and /pricing; BreadcrumbList on inner routes) is rendered via server components. Do not output AggregateRating or Review schema until authentic public customer reviews exist.

### Core Web Vitals & Performance Budgets (2026 Standards)

| Metric | 2026 Google "Good" Threshold | Truptra Launch Target (Mobile 4G) | Mandatory Engineering Mechanism |
| --- | --- | --- | --- |
| LCP (Largest Contentful Paint) | < 2.5s | ≤ 1.8s | Pure HTML/CSS hero typography + code-rendered hero sync widget (zero blocking hero image/video); self-hosted next/font WOFF2. |
| INP (Interaction to Next Paint) | < 200ms | ≤ 120ms | Server Components by default; small "use client" leaf islands; isolated Zustand store preventing parent re-renders. |
| CLS (Cumulative Layout Shift) | < 0.10 | ≤ 0.02 (0.00 goal) | Explicit width/height or aspect-[4/3] on all images and Turnstile container; fixed min-height on tab panels. |
| TTFB (Time to First Byte) | < 800ms | ≤ 300ms | Static Generation (SSG) served from Mumbai CDN edge (bom1). |
| Initial JS Payload | Lean entry chunk | ≤ 130 KB gzipped | Zero root motion import; dynamically import below-fold 8-module sandbox (next/dynamic). |
| Lighthouse Mobile CI | ≥ 90 | Perf ≥92, A11y ≥98, BP ≥95, SEO 100 | Enforced automatically on every Pull Request via Lighthouse CI. |

### Accessibility Compliance (WCAG 2.1 & 2.2 Level AA)

All pages must meet WCAG 2.1 and 2.2 Level AA before staging approval. Text contrast stays ≥ 4.5:1 for normal copy and ≥ 3:1 for large text and UI controls across both Light Mode and KDS Dark Mode, with every status state combining color, text, and icon. Full keyboard navigation (with a first-focus "Skip to main content" link, visible 2px #C94A16 focus rings, zero positive tabindex, and proper focus trapping in drawers/modals) ensures complete operability without a mouse. Semantic HTML enforces strictly one <h1> per page, sequential h2 → h3 headings, proper <header>, <nav>, <main>, <section aria-labelledby>, and <footer> landmarks, and aria-live status updates on forms and interactive POS/KDS state changes. Every mobile interactive control meets a 44×44px minimum tap target (surpassing WCAG 2.2 SC 2.5.8 24×24px), and layouts reflow cleanly down to 320px width without horizontal scrolling.
