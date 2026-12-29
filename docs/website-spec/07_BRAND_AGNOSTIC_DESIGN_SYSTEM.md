# 07 Brand Agnostic Design System

> Source: Truptra Marketing Website Blueprint (uploaded DOCX). Brand-name override: Truptra, based on the uploaded final Antigravity prompt. Research date stated by source: December 29, 2026. Re-verify time-sensitive claims before publication.

### Semantic Token Architecture (5-Minute Rebrandability)

Because Truptra is strictly an internal working codename, every visual variable is abstracted into semantic CSS custom properties inside src/app/globals.css using Tailwind CSS v4 @theme directives. Updating the final brand palette, typography, and name after trademark clearance requires editing only src/app/globals.css and src/config/site.ts with zero component refactoring.

### Color Token System (HEX Values, WCAG AA Contrast-Verified)

| Semantic Token | Light Mode Default | Dark / KDS Default | Semantic Role & Verified WCAG AA Contrast |
| --- | --- | --- | --- |
| --bg-canvas | #FAF9F7 (Warm Alabaster) | #0C0D10 (Matte Charcoal) | Primary page canvas; warm hospitality tone avoids sterile hospital-white glare |
| --bg-surface | #FFFFFF (Pure White) | #16181D (Elevated Slate) | Cards, pricing panels, simulator frames, KDS ticket cards |
| --bg-subtle | #F3F1ED (Soft Stone) | #1F222A (Muted Slate) | Input fills, secondary chips, simulator section backdrop, table headers |
| --text-primary | #171717 (Rich Charcoal) | #F5F5F7 (Off-White) | Headings, dish names, INR totals (16.7:1 on #FAF9F7, 17.5:1 on #0C0D10) |
| --text-secondary | #525252 (Neutral Graphite) | #A1A6B3 (Cool Silver) | Subheadings, body descriptions, metadata (7.4:1 light, 7.6:1 dark) |
| --text-muted | #6B6B6B (Muted Slate) | #7D8391 (Muted Silver) | Captions, disclaimers, placeholders (5.1:1 on #FAF9F7 — never lighter than #6B6B6B) |
| --border-default | #E5E2DC (Warm Hairline) | #2A2D35 (Dark Divider) | Card outlines, section dividers, form borders |
| --border-strong | #C7C2B8 (Tactile Border) | #3D4250 (Active Dark Border) | Hover borders, active secondary outlines |
| --brand-primary | #C94A16 (Spiced Terracotta) | #E8632B (Bright Terracotta) | Primary CTAs & active accents (4.69:1 with #FFFFFF text — darkened from #D9531E to guarantee strict WCAG AA normal-text compliance) |
| --brand-primary-hover | #A93B0E (Deep Terracotta) | #F27642 (Hover Ember) | Hover/active state for primary CTAs (6.33:1 with #FFFFFF text) |
| --brand-soft | #FFF3ED (Warm Tint) | #2C1B14 (Dark Ember Tint) | Highlighted comparison column, active tab pills, subtle focus tints |
| --status-success | #15803D (#DCFCE7 bg) | #22C55E (#142E1E bg) | Ready, Paid, FSSAI Veg square, Live status (5.01:1 on white) |
| --status-warning | #B45309 (#FEF3C7 bg) | #F59E0B (#2E220D bg) | Cooking SLA warning, Phase 2 Planned badge, Egg marker (5.02:1 on white) |
| --status-danger | #B91C1C (#FEE2E2 bg) | #EF4444 (#311517 bg) | Needs Help alert, Overdue KDS ticket, FSSAI Non-Veg marker (6.4:1 on white) |
| --status-info | #1D4ED8 (#DBEAFE bg) | #60A5FA (#142038 bg) | Phase 1 Core MVP badge, Browsing state, Simulation banner (6.7:1 on white) |

### Typography Scale, Spacing Grid & 5 Responsive Breakpoints

Headings use Plus Jakarta Sans (600, 700, 800), body copy uses Inter (400, 500, 600) for clean Indian Rupee (₹) glyph rendering, and identifiers/timers use JetBrains Mono (500, 600)—all self-hosted via next/font/google with display: 'swap' to prevent web-font layout shift. Every INR figure, tax line, quantity, and elapsed KDS clock must enforce font-variant-numeric: tabular-nums. Spacing adheres strictly to a 4px base grid (4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96), with radii of 8px (inputs/buttons), 12px (cards), 16px (simulator frames/modals), 24px (CTA banners), and 9999px (pills). Mobile touch targets enforce a 44×44px minimum (52px height inside KDS simulation).

| Type Token | Desktop (≥1024px) | Mobile (360px–767px) | Weight / Tracking | Primary Usage |
| --- | --- | --- | --- | --- |
| display-xl | 52px / 58px | 32px / 38px | 700 / -0.025em | Homepage Hero H1 |
| display-lg | 36px / 44px | 26px / 32px | 700 / -0.02em | Section H2 & Inner Page H1 |
| heading-md | 24px / 32px | 20px / 26px | 600 / -0.015em | Card group headings, modal titles |
| heading-sm | 18px / 26px | 17px / 24px | 600 / -0.01em | Feature cards, FAQ questions |
| body-lg | 18px / 28px | 16px / 25px | 400 / 0 | Hero subtitle & section leads |
| body-md | 15px / 24px | 15px / 23px | 400 / 0 | Standard paragraphs, table cells |
| body-sm | 13px / 18px | 13px / 18px | 500 / 0.005em | Badges, form helpers, metadata |
| mono-ui | 13px / 18px | 12px / 16px | 500 / 0.02em | KDS clocks, invoice codes, architecture pills |

| Breakpoint | Width | Grid Columns & Gap | Max Container | Side Padding | Layout Behavior |
| --- | --- | --- | --- | --- | --- |
| Mobile Compact | 360px | 4 cols (12px gap) | 100% | 16px | Zero horizontal overflow (320px+ safe); stacked 48px CTAs; card-collapsed comparison table |
| Mobile Standard | 390px | 4 cols (16px gap) | 100% | 16px | Full-width QR/Waiter frames; horizontally scrollable 8-module tab bar with fade cue |
| Tablet Portrait | 768px | 8 cols (20px gap) | 720px | 24px | 2-column feature and pricing grids; clean top bar or drawer navigation |
| Tablet Landscape / Laptop | 1024px | 12 cols (24px gap) | 980px | 32px | Full desktop nav; 12-col hero split; side-by-side interactive sandbox + context sidebar |
| Wide Desktop | 1440px+ | 12 cols (32px gap) | 1280px | 32px | Generous whitespace rhythm; body measure capped at 65–72ch |

### All 13 Core UI Components (States, Primitives & Accessibility)

| # | Component | Variants & Interactive States | Accessibility & Functional Standard |
| --- | --- | --- | --- |
| 1 | Button | primary (#C94A16), secondary (#171717), outline, ghost, whatsapp (#15803D); sizes sm/md/lg (36/44/52px); states default, hover, active, loading, disabled. | focus-visible:ring-2 ring-offset-2; aria-busy="true" during async submission. |
| 2 | SiteHeader & MobileNavDrawer | Transparent hero state → frosted sticky scrolled state; full-height mobile drawer via Radix Dialog. | <nav aria-label="Main navigation">, aria-current="page", Escape close, focus trap. |
| 3 | Badge (Readiness & Status) | available, mvp-dev, planned, roadmap, simulation, veg, non-veg, jain. | Always pairs dot/icon + explicit text label—never conveys state by color alone. |
| 4 | Card | Standard #FFFFFF surface (24px padding, 12px radius, 1px solid #E5E2DC), featured #FFF3ED tint, dark #16181D trust variant. | Clean semantic heading hierarchy inside cards; no nested clickable elements inside clickable cards. |
| 5 | SegmentedTabs | Horizontal pill switcher for 8-module simulator and 4-format selector; horizontal scroll snap on mobile. | Built on Radix Tabs with Arrow Left/Right keyboard traversal and aria-selected. |
| 6 | PricingCard & BillingSwitch | Monthly/Annual switch + GST-inclusive breakdown row + featured Founding Pilot card. | Accessible role="switch" with aria-checked; tabular-nums currency rendering. |
| 7 | DeviceFrame | PhoneFrame (375px), KdsTabletFrame (dark landscape), DesktopPosFrame (browser chrome). | Persistent non-dismissible top INTERACTIVE SIMULATION · SAMPLE DATA bar. |
| 8 | FormField Controls | Input, IndiaPhoneInput (+91 prefix + 10-digit validation), Select, Textarea, ConsentCheckbox. | Explicit <label htmlFor>, aria-invalid, aria-describedby linked to inline error message. |
| 9 | FaqAccordion | Expandable disclosure rows with +/− icon rotation (200ms CSS grid transition). | Radix Accordion with Enter/Space keyboard control, aria-expanded, aria-controls. |
| 10 | Modal & ActionDrawer | Fullscreen demo modal, 80mm thermal receipt preview modal, floor-map table slide-over drawer. | Radix Dialog trapping keyboard focus, closing on Esc/backdrop, returning focus to trigger. |
| 11 | ComparisonTable | Semantic 4-column table on ≥768px; clean 2-column competitor-picker card view on <768px. | Semantic <thead>, <th scope="col">, <th scope="row">; zero horizontal clipping on 360px. |
| 12 | AlertBanner / Toast | Success (real reference ID), Error (real failure + Retry + WhatsApp fallback), Info notice. | role="status" (aria-live="polite") for confirmations; role="alert" (aria-live="assertive") for errors. |
| 13 | DietaryMarker | Inline FSSAI-aligned SVG squares: Green dot (VEG), Red/brown triangle (NON_VEG), Amber dot (EGG), plus Jain pill. | Accessible aria-label (e.g., "Vegetarian") on marker span; decorative SVG paths aria-hidden="true". |
