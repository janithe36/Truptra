# 03 Feature Readiness And Website Strategy

> Source: Truptra Marketing Website Blueprint (uploaded DOCX). Brand-name override: Truptra, based on the uploaded final Antigravity prompt. Research date stated by source: December 29, 2026. Re-verify time-sensitive claims before publication.

### Honest Feature Readiness Cross-Check (Reconciled Against Existing Truptra Docs)

Cross-checking README.md, PRODUCT_REQUIREMENTS.md, VIDEO_REFERENCE_ANALYSIS.md, DATABASE_SCHEMA.md, API_DOCUMENTATION.md, and IMPLEMENTATION_ROADMAP.md confirms that Phase 0 (Architecture, 40-table PostgreSQL RLS Schema, API/Socket Contracts, Security/DPDP Model, and PRD) is complete, while actual software delivery spans Phases 1–4. To enforce strict honesty across every marketing page, the readiness matrix below maps all 24 capability items (2 available marketing/blueprint assets, 9 Phase 1 MVP modules under development, 8 planned Phase 2–3 commercial/automation modules, and 5 Phase 4+ future extensions) to their exact approved website badges.

| # | Module / Capability | PRD Ref | Verified Readiness Status | Target Phase | Approved Website Badge & Copy Rule |
| --- | --- | --- | --- | --- | --- |
| 1 | Marketing Website, Interactive Simulations & Lead/Pilot Intake | Web Spec | Confirmed / Available (upon launch) | Launch | Live marketing site; tag every interactive preview "Interactive Simulation · Sample Data". |
| 2 | Multi-Tenant Architecture, 40-Table RLS Schema & API Blueprint | Docs | Confirmed / Available (Phase 0 Blueprint) | Phase 0 | Reference accurately as "Architected from day one for Mumbai cloud & multi-tenant RLS isolation". |
| 3 | Restaurant Onboarding Wizard & Multi-Role RBAC (7 Roles) | M2, RBAC | Under Development | Phase 1 (Wks 1–8) | Core MVP · Pilot Cohort — describe <15 min self-serve/assisted onboarding target. |
| 4 | Floor Plan & Interactive Table Lifecycle Management | M4, M5 | Under Development | Phase 1 (Wks 1–8) | Core MVP + Interactive Floor Map Simulator (merge, transfer, live status states). |
| 5 | Digital Menu, Variants, Modifiers, Allergens & Instant 86 Toggle | M7 | Under Development | Phase 1 (Wks 1–8) | Core MVP — show Half/Full, Jain/Veg FSSAI markers, exclusions (No Onion), instant sold-out sync. |
| 6 | Signed Opaque Table QR Ordering & Live Order Status Tracker | M6, M8 | Under Development | Phase 1 (Wks 1–8) | Core MVP + Interactive Mobile QR Simulator (optional, no forced phone number). |
| 7 | Order State Machine & Optional Staff Approval Gate | M9 | Under Development | Phase 1 (Wks 1–8) | Core MVP — highlight anti-fake-order approval gate & revocable signed QR tokens. |
| 8 | Station-Based Kitchen Display System (Tandoor/Curry/Drinks KDS) | M10 | Under Development | Phase 1 (Wks 1–8) | Core MVP + Interactive Dark-Mode KDS Simulator (key differentiator vs. Zoho POS). |
| 9 | Waiter Companion App (Service Alerts + Manual Order Fallback) | M11 | Under Development | Phase 1 (Wks 1–8) | Core MVP + Interactive Waiter Simulator (proves non-QR/older guests are never excluded). |
| 10 | Counter POS, 5%/18% GST Billing & Browser 80mm Print Receipts | M12, M13 | Under Development | Phase 1 (Wks 1–8) | Core MVP + Interactive GST POS Simulator (Cash, Counter UPI, External EDC Card). |
| 11 | Basic Owner Live Overview Dashboard (Today's Pulse) | M16 | Under Development | Phase 1 (Wks 1–8) | Core MVP + Interactive Today's Sales & Active Tables Simulator. |
| 12 | Razorpay Online UPI/Card Webhooks & Advanced Split Billing | M13 | Planned | Phase 2 (Wks 9–14) | Planned · Phase 2 — show in roadmap & simulated split-bill demo with explicit Phase 2 tag. |
| 13 | Customer CRM, DPDP Consent Ledger & Points Loyalty | M14, M15 | Planned | Phase 2 (Wks 9–14) | Planned · Phase 2 — emphasize 100% restaurant-owned guest data & explicit opt-in consent. |
| 14 | Post-Meal 5-Star Reviews & Low-Rating Manager Alerts | M15, M18 | Planned | Phase 2 (Wks 9–14) | Planned · Phase 2 — highlight instant manager escalation on ≤2★ ratings. |
| 15 | Multi-Branch Central Menu, Deep Analytics & GSTR-1 CSV Exports | M3, M16 | Planned | Phase 2 (Wks 9–14) | Planned · Phase 2 — present transparently for 2–10 outlet brands joining pilot waitlist. |
| 16 | Offline PWA Billing Queue & Local ESC/POS Silent Print Bridge | Ops | Planned | Phase 2 (Wks 9–14) | Planned · Phase 2 — be candid: never falsely claim native desktop offline SQLite on Day 1. |
| 17 | Event-Driven Automation Engine (BullMQ Retries & DLQ) | M18 | Planned | Phase 3 (Wks 15–20) | Planned · Phase 3 — position as reliability-first automation decoupled from core POS. |
| 18 | WhatsApp Business Platform (Meta Cloud API) Receipts & Win-Back | M17, M19 | Planned | Phase 3 (Wks 15–20) | Planned · Phase 3 — disclose transparent Meta India rates (₹0.115 utility / ₹0.8631 marketing ex-GST). |
| 19 | Native Google Sheets OAuth Sync, Outbound n8n Webhooks & Email/DLT SMS | M19, M21 | Planned | Phase 3 (Wks 15–20) | Planned · Phase 3 — clarify core POS never depends on n8n or Google Sheets uptime. |
| 20 | Platform Super Admin & Automated Razorpay SaaS Billing | M1, M20 | Future Possibility | Phase 4 (Wks 21+) | Internal control plane; omit from customer feature promises. |
| 21 | Recipe-Level Inventory, Wastage & Food-Cost Variance | Ph4 | Future Possibility | Phase 4 (Wks 21+) | Roadmap · Phase 4 Preview — clearly badged in simulator so buyers needing deep ERP today aren't misled. |
| 22 | Takeaway Pre-Order Portal & Optional Category B Demo Storefront | Ph4 | Future Possibility | Phase 4 (Wks 21+) | Roadmap · Future — documented separately in OPTIONAL_RESTAURANT_DEMO_WEBSITE_SPEC.md. |
| 23 | Swiggy / Zomato / ONDC Aggregator Injection & Tally Export | Out of MVP | Future Possibility | Phase 4+ | Mandatory Honest Disclosure: Explicitly notify delivery-heavy cloud kitchens that Swiggy/Zomato direct sync is on the future roadmap, not Phase 1 MVP. |
| 24 | Wait-Time Mini-Games (Spice Quiz) & Hotel PMS Integration | Out of MVP | Future Possibility | Post-Phase 4 | Exclude from primary marketing site to maintain disciplined operational positioning. |

### Target Customer Segments & Beachhead Prioritization

According to the NRAI India Food Services Report 2024, India's food services sector reached ₹5.69 lakh crore in FY24 (projected to ₹7.76 lakh crore by FY28 at 8.1% CAGR), with the organised sector growing faster at 13.2% CAGR and casual dining accounting for 48% of organised share (49% in Kearney-Swiggy's 2025 report). Grounded in both market structure and dine-in workflow evidence, the website targets one sharply defined beachhead while honestly disqualifying poor fits.

The primary beachhead consists of busy independent casual dining restaurants and modern cafes (15–60 tables) across Tier-1 and fast-growing Tier-2 cities (such as Pune, Bengaluru, Hyderabad, Ahmedabad, and Jaipur). In these venues, waiters face peak-hour ordering bottlenecks, multi-round dining (starters, mains, drinks, desserts) drives check size, multi-station kitchen routing (Tandoor, Curry, Beverages) stops wrong dishes, and owners want an all-in-one stack without paying ₹30,000–₹40,000+ in legacy add-on bundles. The secondary growth segment covers emerging 2–10 outlet dine-in and cafe brands outgrowing ₹399–₹499 counter apps yet priced out of enterprise chains' ₹50,000–₹2,00,000+/outlet/year contracts. High-throughput QSRs, food courts, and campus canteens form a selective tertiary fit. Conversely, the site explicitly advises delivery-only cloud kitchens (generating 70%+ volume on Swiggy/Zomato), white-glove fine dining, and tiny 4–6 table eateries where QR adds no operational leverage to wait for Phase 4 aggregator integrations or use simpler counter tools.

### Three Alternative Homepage Positioning Directions and Strongest Pick

| Dimension | Direction 1: "The Budget Billing Challenger" | Direction 2: "AI-First QR Ordering Assistant" | Direction 3: "The Unified Dine-In Operating System" (STRONGEST PICK) |
| --- | --- | --- | --- |
| Core Headline Angle | "GST Restaurant Billing & QR Ordering From ₹499/mo" | "AI Menu & Smart Upselling on Every Indian Table" | "One calm operating system for busy dine-in floors, kitchens, and counters." |
| Primary Audience | Price-sensitive dhabas and small takeaway counters | Tech-forward cafes and pubs chasing ticket uplift | Busy casual dining venues, cafes, and 2–10 outlet dine-in brands |
| Strengths | Simple value anchor; immediate affordability framing | Novel visual hook; strong AOV narrative (similar to DineomAI) | Directly beats Zoho POS (no KDS), Billzova/Pangat (counter-first), and Petpooja (paid KDS/QR/Captain bundles + support friction); aligns 100% with Truptra's 7-surface architecture |
| Commercial Risks | Unwinnable race to the bottom against Zoho Free POS (₹0 up to ₹12L), Billzova (₹399), and Pangat (₹499); unsustainable unit economics | Triggers documented Indian diner resistance to forced QR menus; AI upsell engine is not part of Phase 1 MVP | Demands crisp interactive browser proofs so operators immediately feel speed and simplicity rather than legacy ERP heaviness |

Why Direction 3 Wins: Entering India's ₹0–₹499/month counter-billing bracket in late 2026 means fighting Zoho's subsidised free tier and razor-thin SMB margins. Positioning Truptra as the calm, unified dine-in operating system—combining floor map, station KDS, waiter app, optional zero-signup QR, and GST billing on existing devices with transparent flat pricing and founder-led pilot onboarding—targets an open, defensible segment while staying 100% faithful to the actual Phase 1 MVP architecture.

### Placeholder Governance Standard (src/config/site.ts)

Antigravity AI must centralize every unconfirmed brand, commercial, and legal identifier in src/config/site.ts so nothing is hard-coded across pages: Truptra (dev fallback Truptra with preview tag; zero trademark claim), [LEGAL_ENTITY_NAME], [DOMAIN], [CONTACT_EMAIL], [SUPPORT_EMAIL], [WHATSAPP_E164], [PILOT_CITY_TBD], [PILOT_COHORT_LIMIT] (e.g., 10 founding pilot outlets), [PILOT_OFFER_TERMS_TBD], and indicative pricing values (₹999/mo Starter, ₹1,799/mo Growth, ₹1,499/branch/mo Multi-Branch Scale—always tagged "Indicative Early-Access Pricing — Subject to Pilot Validation").
