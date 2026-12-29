# 08 Animation And Interaction Spec

> Source: Truptra Marketing Website Blueprint (uploaded DOCX). Brand-name override: Truptra, based on the uploaded final Antigravity prompt. Research date stated by source: December 29, 2026. Re-verify time-sensitive claims before publication.

### Motion Architecture, Bundle Discipline & 4G Android Priority

Motion on Truptra exists strictly to clarify real-time state handoffs (e.g., Guest Order → KDS Ticket → Settled Bill), never to delay content paint on budget Indian Android smartphones over 4G. Following 2026 Next.js 15 performance engineering practice, simple hovers, focus rings, accordions, and pulsing live dots use pure zero-JS CSS transitions and @keyframes. Where spring physics or shared tab indicators add real clarity, load motion/react via LazyMotion + domAnimation (~15KB lazy vs. 30–34KB full bundle) strictly inside leaf Client Components ("use client")—never in the root layout.tsx Server Component. Every animated property is restricted to GPU-composited transform and opacity (zero layout-thrashing width, height, top, left, or margin animations), and the entire above-the-fold hero renders immediately at opacity: 1 on server first paint so LCP is never penalized.

### Exact Trigger, Timing, Easing & Fallback Matrix

| UI Element / Interaction | Trigger | Properties Animated | Duration | Easing / Physics | Mobile (<768px) Adaptation | prefers-reduced-motion: reduce Fallback |
| --- | --- | --- | --- | --- | --- | --- |
| Hero Live Sync Switcher | Click/tap step 1/2/3 | opacity, translateY(6px → 0) | 180ms | cubic-bezier(0.22, 1, 0.36, 1) | Same lightweight transition | Instant state swap (0ms) |
| 8-Module Simulator Tab Pill | Click/tap tab | transform (layoutId shared pill) | 220ms | Spring (stiffness: 420, damping: 34) | Pure CSS bg shift (120ms) | Instant highlight (0ms) |
| Simulator Order / KDS / Bill Update | State mutation | opacity, scale(0.97 → 1) | 180ms | ease-out | Same | Instant update (0ms) |
| KDS Overdue / Needs Help Dot | Continuous when SLA >10m or NEEDS_HELP | opacity(1 → 0.55 → 1) on badge dot | 1800ms loop | ease-in-out | Same (GPU compositor only) | Static solid red dot + OVERDUE text |
| Below-Fold Section Reveal | IntersectionObserver (once: true, amount: 0.15) | opacity(0 → 1), translateY(14px → 0) | 320ms | cubic-bezier(0.22, 1, 0.36, 1) | Opacity-only (180ms), no vertical slide | Immediate opacity: 1 (0ms) |
| Pricing Monthly/Annual Switch | Toggle click | Knob translateX, value opacity | 160ms | cubic-bezier(0.4, 0, 0.2, 1) | Same | Instant swap (0ms) |
| Modal / Thermal Receipt Drawer | Button click | Backdrop opacity, Panel translateY(12px → 0) | 200ms | cubic-bezier(0.16, 1, 0.3, 1) | Bottom sheet translateY(24px → 0) | Instant visibility (0ms) |
| FAQ Accordion Disclosure | Click / Enter / Space | CSS grid-row + chevron rotate(180deg) | 200ms | ease-out | Same | Instant expand/collapse (0ms) |
| Button Press Feedback | Pointer down / hover | scale(0.98) active; bg color 150ms | 120ms | ease-out | Active press only (no sticky hover) | Color shift only, zero scale |

Wrap every client motion island inside <MotionConfig reducedMotion="user"> (since Motion defaults reducedMotion to "never" unless opted in), backed by a global CSS @media (prefers-reduced-motion: reduce) rule eliminating all transitions and keyframe animations.
