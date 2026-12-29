# 05 Homepage Wireframe And Inner Pages Spec

> Source: Truptra Marketing Website Blueprint (uploaded DOCX). Brand-name override: Truptra, based on the uploaded final Antigravity prompt. Research date stated by source: December 29, 2026. Re-verify time-sensitive claims before publication.

### Complete 10-Attribute Section-by-Section Homepage Wireframe Specification

Every section of the homepage (/) is defined below across all 10 required attributes—(1) Section ID & Name, (2) Strategic Objective, (3) Layout & Grid, (4) Visual Hierarchy, (5) Exact Components, (6) Copy & Content Slots, (7) Interactive States, (8) Mobile Adaptation, (9) Honesty/Compliance Guardrail, and (10) Primary/Secondary CTA Target—so Antigravity AI can build directly from specification.

#### Section 1: Sticky Top Navigation Bar (sec-header)

| Attribute | Exact Implementation Specification |
| --- | --- |
| 1. ID & Name | sec-header — Global Sticky Navigation Bar |
| 2. Strategic Objective | Provide instant site orientation and frictionless access to Interactive Demo, Walkthrough Form, and WhatsApp from any scroll depth. |
| 3. Layout & Grid | Full-width sticky bar (68px desktop, 60px mobile), max-w-7xl (1280px) flex row (justify-between items-center), 1px solid #E5E2DC bottom hairline on scroll (backdrop-blur-md bg-[#FAF9F7]/90). |
| 4. Visual Hierarchy | Left wordmark anchors brand; high-contrast terracotta Book Demo button (#C94A16) holds highest visual weight on right. |
| 5. Components | BrandLogo, 5 NavLink items, WhatsAppQuickLink, Button (primary), MobileMenuTrigger + MobileNavDrawer (Radix Dialog). |
| 6. Copy Slots | Truptra, Early Access, Product, Interactive Demo, For Restaurants, Pricing, Roadmap, WhatsApp, Book Demo. |
| 7. Interactive States | Transparent over hero at scrollY = 0, frosted surface + subtle shadow past 16px; active route underline; Esc closes mobile drawer and restores focus. |
| 8. Mobile (360px–390px) | Collapses 5 links into full-height accessible drawer; keeps Truptra, compact Demo CTA, and 44×44px menu toggle on one crisp line. |
| 9. Honesty Guardrail | Zero fake Sign In dead links; Early Access pill transparently communicates startup stage. |
| 10. CTA Targets | Primary Book Demo → /contact?intent=demo; Secondary WhatsApp → https://wa.me/[WHATSAPP_E164]?text=.... |

#### Section 2: Above-the-Fold Split Hero (sec-hero)

| Attribute | Exact Implementation Specification |
| --- | --- |
| 1. ID & Name | sec-hero — Split Value Proposition + Live Synchronized Table 05 Preview |
| 2. Strategic Objective | Establish Indian dine-in Restaurant OS clarity in under 5 seconds and prove product craft immediately via a tactile 3-step live widget. |
| 3. Layout & Grid | 12-column desktop grid (max-w-7xl, gap-12, py-16 lg:py-24): Left 6 cols copy & CTAs; Right 6 cols HeroLiveTableSyncWidget. |
| 4. Visual Hierarchy | 52px display H1 + primary CTA on left; interactive Table 05 state-switcher mockup on right (pure code UI—zero hero stock photo bloat). |
| 5. Components | StatusPill, H1, LeadParagraph, ButtonGroup, AssuranceRow (3 icon bullets), HeroLiveTableSyncWidget. |
| 6. Copy Slots | Pill: Building with Founding Indian Restaurants · Early-Access Pilot Open; H1: "One calm operating system for busy dine-in floors, kitchens, and counters." + 3 micro-assurances (0% commission, No forced guest phone numbers, No KDS/QR bundle traps). |
| 7. Interactive States | Visitors tap 3 buttons inside the widget (1. Table 05 Orders → 2. Kitchen Stations Fire → 3. Split UPI + GST Bill) for instant synced UI state changes (INP < 100ms). |
| 8. Mobile (360px–390px) | Vertical stack (Copy + full-width 48px CTAs above HeroLiveTableSyncWidget); H1 scales cleanly to 32px/38px with zero wrap clipping. |
| 9. Honesty Guardrail | Widget header displays persistent pill: Interactive Simulation · Sample Data ("Zaika Spice Kitchen"); zero fake customer logos or diner counts. |
| 10. CTA Targets | Primary Explore Interactive Demo → smooth scroll #sec-simulator; Secondary Book a 15-Min Walkthrough → /contact?intent=demo. |

#### Section 3: The Real Dine-In Friction Strip (sec-problems)

| Attribute | Exact Implementation Specification |
| --- | --- |
| 1. ID & Name | sec-problems — Operational Friction Diagnosis (4-Card Grid) |
| 2. Strategic Objective | Demonstrate first-hand understanding of Saturday-night Indian restaurant bottlenecks rather than generic SaaS slogans. |
| 3. Layout & Grid | Centered max-w-2xl header + 4-column equal-height grid (grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6, py-16). |
| 4. Visual Hierarchy | Crisp #FFFFFF cards on #FAF9F7 canvas; bold pain headlines paired with muted "Before" vs. highlighted "With Truptra" contrast lines. |
| 5. Components | SectionEyebrow, H2, 4 FrictionCard components (lucide-react 20px icons). |
| 6. Copy Slots | (1) Missed KOTs & Wrong Customisations; (2) Waiters Trapped Running Menus & Bills; (3) Slow Group Checkouts & Split-Bill Math; (4) Blind POS Bundles & Slow Support. |
| 7. Interactive States | Subtle border color transition (#E5E2DC → #C94A16/40) on desktop hover; static legibility on mobile. |
| 8. Mobile (360px–390px) | Single-column vertical stack (gap-4, 20px card padding) for scannable thumb scrolling. |
| 9. Honesty Guardrail | Qualitative workflow improvements only—zero invented statistical claims such as "increases revenue by 42%". |
| 10. CTA Targets | Inline anchor link: See how all 8 screens stay in sync → (#sec-simulator). |

#### Section 4: Flagship Interactive 8-Module Product Simulator (sec-simulator)

| Attribute | Exact Implementation Specification |
| --- | --- |
| 1. ID & Name | sec-simulator — Cross-Synchronized Restaurant OS Sandbox Preview |
| 2. Strategic Objective | Let Indian owners test real connected workflows anonymously—outperforming demo-gated incumbents while matching/exceeding Pangat.online and FoodNex. |
| 3. Layout & Grid | Full-bleed #F3F1ED container (py-20), inner max-w-7xl: Top = Headline + persistent simulation strip; Middle = 8-tab bar; Bottom = 12-column split (8 cols live simulator workspace + 4 cols module brief & readiness sidebar). |
| 4. Visual Hierarchy | Live workspace dominates 66% width; selecting Kitchen KDS switches the inner workspace to authentic high-contrast Dark Mode (#0C0D10). |
| 5. Components | SimulationBanner, SegmentedTabs (8 tabs), lazy-loaded SandboxShell (client island), ModuleContextSidebar (Badge, 3 bullets, Reset Demo). |
| 6. Copy Slots | Authentic Indian sample menu & billing dataset defined in File 06 (integer paise math, FSSAI dietary markers, CGST 2.5% + SGST 2.5%). |
| 7. Interactive States | Shared Zustand store across all 8 tabs: ordering in QR updates KDS & Floor Map; bumping KDS updates Waiter & QR Tracker; 86'ing an item disables it on QR Menu; settling POS bill updates Analytics live. |
| 8. Mobile (360px–390px) | Horizontally scrollable snap tab strip with fade hint; mobile-native tabs (QR, Waiter) render full-width; desktop tabs (POS, KDS, Floor Map) render responsive mobile views + Open Fullscreen Sandbox button. |
| 9. Honesty Guardrail | Non-dismissible INTERACTIVE SIMULATION · SAMPLE DATA banner; Phase 2 (CRM) and Phase 4 (Inventory) tabs display explicit Planned / Roadmap Preview pills. |
| 10. CTA Targets | Open Fullscreen Sandbox → (/demo) and Walk Through This on Your Own Menu (/contact?intent=demo). |

#### Section 5: End-to-End "One Table, Three Teams" Workflow Story (sec-workflow)

| Attribute | Exact Implementation Specification |
| --- | --- |
| 1. ID & Name | sec-workflow — Three-Persona Dine-In Journey + Human-First Guarantee |
| 2. Strategic Objective | Synthesize sunday's 3-persona clarity and DASTIQ's directness while preempting India's top QR objection (older/non-tech guests). |
| 3. Layout & Grid | 3-column horizontal flow (lg:grid-cols-3 gap-8) connected by directional indicators, sitting above a full-width warm-tinted HumanFirstAssuranceBanner. |
| 4. Visual Hierarchy | Large monospace numerals (01, 02, 03), role pills (FOR GUESTS, FOR WAITERS & KITCHEN, FOR OWNERS & CASHIERS), crisp scannable action points. |
| 5. Components | 3 PersonaWorkflowCard components + HumanFirstAssuranceBanner. |
| 6. Copy Slots | (01) Optional zero-login QR menu & multi-round ordering; (02) Staff approval gate + station KDS + manual waiter order fallback; (03) Merged multi-round GST bill, split UPI/Cash, live owner overview. Callout: "QR is always optional—never forced." |
| 7. Interactive States | Static high-readability cards with deep link to /product. |
| 8. Mobile (360px–390px) | Vertical stepper with crisp left connecting rule (border-l-2 border-[#E5E2DC]). |
| 9. Honesty Guardrail | Explicitly confirms zero mandatory guest phone-number gating (avoiding verified Indian diner spam complaints) and preserves printed menus + waiter entry. |
| 10. CTA Targets | Explore All 7 Dedicated Surfaces → (/product). |

#### Section 6: Honest Readiness & Public Roadmap Board (sec-readiness)

| Attribute | Exact Implementation Specification |
| --- | --- |
| 1. ID & Name | sec-readiness — Transparent Phase 1 vs. Phases 2–3 vs. Phase 4+ Board |
| 2. Strategic Objective | Differentiate through radical early-stage honesty—earning founder-to-founder trust by refusing to market roadmap items as shipped software. |
| 3. Layout & Grid | 3-column board (grid-cols-1 md:grid-cols-3 gap-6, py-16) + bottom candid "Honest Fit Note" banner. |
| 4. Visual Hierarchy | Color-coded 4px top card rules paired with explicit text labels: Info Blue (Phase 1 Core MVP — Building for Pilot), Warning Amber (Phases 2–3 — Planned Next), Neutral Slate (Phase 4+ — Future Roadmap). |
| 5. Components | 3 RoadmapColumnCard blocks + HonestFitCallout. |
| 6. Copy Slots | Lists exact Phase 1–4 modules from File 03 plus explicit disclosure that Swiggy/Zomato direct aggregator sync is Phase 4+, advising delivery-only cloud kitchens candidly. |
| 7. Interactive States | Hover highlight on module rows; mobile uses collapsible phase accordions (Phase 1 open by default). |
| 8. Mobile (360px–390px) | Vertical accordion stack keeping vertical scroll concise. |
| 9. Honesty Guardrail | Mirrors IMPLEMENTATION_ROADMAP.md verbatim; prevents sales-call disappointment or misrepresentation. |
| 10. CTA Targets | Apply to Shape the Pilot Cohort → (/contact?intent=pilot). |

#### Section 7: Built for Your Format Selector (sec-formats)

| Attribute | Exact Implementation Specification |
| --- | --- |
| 1. ID & Name | sec-formats — Interactive Indian Restaurant Format Fit Selector |
| 2. Strategic Objective | Let owners immediately see how Truptra fits their exact service model and existing hardware. |
| 3. Layout & Grid | 4 horizontal format pills above a 12-column split card (7 cols operational workflow fit + BYOD hardware chips; 5 cols structured floor checklist/environment thumbnail). |
| 4. Visual Hierarchy | Active pill in #171717 charcoal with #FFFFFF text; clean "Runs on Hardware You Already Own" chip row. |
| 5. Components | SegmentedTabs (4 formats), FormatDetailPanel, HardwareChips (Android Tablets, Waiter Phones, Existing Counter PC, 58mm/80mm Thermal Printers). |
| 6. Copy Slots | Tailored Indian workflows for Casual Dining, Cafes & Bakeries, 2–10 Outlet Brands, and QSR & Food Courts. |
| 7. Interactive States | Tab switch updates detail panel smoothly (150ms opacity crossfade, instant under reduced motion). |
| 8. Mobile (360px–390px) | 2×2 tap-friendly pill grid (min-h-[44px]) above single-column detail card. |
| 9. Honesty Guardrail | Explicitly notes multi-branch consolidation is Phase 2 Planned and notes where formats like tiny 4-table rooms or luxury fine dining may not need QR ordering. |
| 10. CTA Targets | Read the Full Format Fit Guide → (/for-restaurants). |

#### Section 8: Honest Structural Comparison (sec-comparison)

| Attribute | Exact Implementation Specification |
| --- | --- |
| 1. ID & Name | sec-comparison — Fair Category Comparison Matrix |
| 2. Strategic Objective | Clarify structural differences vs. legacy bundled POS stacks and ultra-basic counter apps without unfair attacks on named competitors. |
| 3. Layout & Grid | max-w-6xl 4-column semantic table (Criteria |
| 4. Visual Hierarchy | Truptra column highlighted with #FFF3ED warm tint and 2px #C94A16 top/side border; icon + text labels in every cell. |
| 5. Components | ComparisonTable (desktop/tablet), MobileCompetitorToggleCards (<768px), FairnessFootnote. |
| 6. Copy Slots | 7 decision criteria: Station KDS Inclusion, Optional Zero-Signup QR + Waiter Sync, GST & Bundle Clarity, Hardware Lock-In (BYOD), Guest Data Ownership (DPDP), Onboarding/Support Access, Contract/Export Freedom. |
| 7. Interactive States | Mobile renders a clean 2-column comparison with dropdown selector (`Compare against: Legacy POS Bundles |
| 8. Mobile (360px–390px) | Zero horizontal table overflow; clean stacked comparison cards. |
| 9. Honesty Guardrail | Includes transparent footnote acknowledging incumbent strengths (e.g., mature Swiggy/Zomato integrations and multi-year field track records). |
| 10. CTA Targets | Explore Indicative Pricing → (/pricing). |

#### Section 9: Transparent Indicative Pricing & Founding Pilot Offer (sec-pricing-preview)

| Attribute | Exact Implementation Specification |
| --- | --- |
| 1. ID & Name | sec-pricing-preview — Indicative SaaS Tiers + Founding Pilot Partner Card |
| 2. Strategic Objective | Deliver upfront pricing clarity (including real 18% GST outlay) while honestly framing pre-launch rates as pilot-validated hypotheses. |
| 3. Layout & Grid | Centered Monthly/Annual switch + 3-column pricing grid (grid-cols-1 lg:grid-cols-3 gap-6) + bottom PassThroughTransparencyBar. |
| 4. Visual Hierarchy | Founding Pilot Partner card visually anchored with dark badge & primary CTA; Starter (₹999/mo*) and Growth (₹1,799/mo*) show both pre-GST and + 18% GST total cash cost cleanly in tabular-nums. |
| 5. Components | BillingCycleSwitch, 3 PricingCard blocks, GstTransparencyCallout, PassThroughBar. |
| 6. Copy Slots | Exact indicative tiers from BUSINESS_MODEL.md + explicit note on non-recoverable 18% GST for standalone 5%-GST restaurants + 0% dine-in commission & own-Razorpay direct bank settlement. |
| 7. Interactive States | Toggling Monthly / Annual (2 Months Free) recalculates exact pre-GST and GST-inclusive INR figures via src/lib/money.ts. |
| 8. Mobile (360px–390px) | Stacks vertically with Founding Pilot Partner placed first on mobile so early-stage prospects see the primary active offer immediately. |
| 9. Honesty Guardrail | Mandatory asterisk disclosure (*Indicative Pre-Launch Pricing — Subject to Pilot Validation); zero fake countdown timers or artificial scarcity claims. |
| 10. CTA Targets | Apply for Founding Pilot (/contact?intent=pilot) and View Full Pricing & GST Breakdown → (/pricing). |

#### Section 10: Security, Data Ownership & Engineering Trust Strip (sec-trust-architecture)

| Attribute | Exact Implementation Specification |
| --- | --- |
| 1. ID & Name | sec-trust-architecture — Architectural Reliability & DPDP Privacy Guarantees |
| 2. Strategic Objective | Earn B2B trust through verifiable engineering rigor rather than fabricated logos or unverified testimonials. |
| 3. Layout & Grid | High-contrast dark slate section (#111318, text #F5F5F7, py-16), max-w-7xl, 4-column grid (grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6). |
| 4. Visual Hierarchy | Monospace technical pills (ap-south-1 Mumbai, PostgreSQL RLS, Integer Paise Math, DPDP-Ready Consent) paired with plain-English owner benefits. |
| 5. Components | 4 ArchitectureTrustCard blocks + ComplianceHonestyFootnote. |
| 6. Copy Slots | (1) India Data Hosting (ap-south-1); (2) Hard Multi-Tenant Isolation (PostgreSQL RLS); (3) Audit-Ready Integer Paise GST Math; (4) 100% Restaurant-Owned Guest Data (DPDP Act 2023 & Rules 2025 opt-in consent, Razorpay hosted checkout so raw card data never hits our servers). |
| 7. Interactive States | Static architectural band with subtle border elevation on hover. |
| 8. Mobile (360px–390px) | Single-column cards with generous vertical rhythm (gap-4). |
| 9. Honesty Guardrail | Strictly prohibits claiming "ISO 27001 Certified", "SOC 2 Certified", or "PCI-DSS Level 1 Certified"—describes implemented architectural design only. |
| 10. CTA Targets | Read Our Privacy & Data Ownership Approach → (/privacy). |

#### Section 11: Operator FAQ Accordion, Final Conversion Banner & Global Footer (sec-faq-cta-footer)

| Attribute | Exact Implementation Specification | | :--- | :--- | | 1. ID & Name | sec-faq-cta-footer — Real-World FAQs, Conversion Close & Footer | | 2. Strategic Objective | Resolve practical Indian restaurant objections transparently and convert qualified owners to a walkthrough or WhatsApp chat. | | 3. Layout & Grid | Centered max-w-3xl 8-question FAQ Accordion → Rounded 24px high-contrast Final CTA Banner (max-w-6xl) → 4-column Global Footer (max-w-7xl). | | 4. Visual Hierarchy | Crisp FAQ questions (17–18px SemiBold) with clear +/− disclosure icons; bold Final CTA Banner with dual Walkthrough + WhatsApp buttons. | | 5. Components | FaqAccordion (Radix primitive synced with FAQPage JSON-LD), FinalCtaBanner, SiteFooter. | | 6. Copy Slots | 8 candid FAQs: (1) Live today vs. pilot stage? (2) Older guests & optional QR? (3) Existing hardware/printers? (4) 5% standalone vs. 18% hotel GST? (5) Wi-Fi drops? (6) Zero commission? (7) Swiggy/Zomato timeline? (8) Guest data ownership? | | 7. Interactive States | Keyboard accessible (Enter/Space, aria-expanded); 200ms CSS disclosure (instant under reduced motion). | | 8. Mobile (360px–390px) | ≥52px accordion tap targets; stacked full-width banner CTAs; 2-column compact footer grid above legal bar. | | 9. Honesty Guardrail | Footer carries explicit codename/early-access notice: "Truptra (Working Codename: Truptra) · Early-Access Product · [LEGAL_ENTITY_NAME] · 0% dine-in commission · Payouts settle directly to your bank." | | 10. CTA Targets | Book a 15-Min Walkthrough (/contact?intent=demo) and Chat on WhatsApp (wa.me/[WHATSAPP_E164]). |

### Inner Pages Specification (Launch Essentials v1)

| Route | Structural Blueprint & Sections | Mandatory Honesty & Conversion Guardrails |
| --- | --- | --- |
| /product | Hero ("Seven dedicated screens—because a hot kitchen shouldn't share a UI with a billing counter") → Sticky horizontal surface jump-nav (Guest QR, Floor Map, Station KDS, Waiter App, GST POS, Owner Analytics, Security & Integrations) → Alternating 2-column capability breakdowns + inline UI previews → BYOD Hardware & 58mm/80mm Printer Guide → Bottom CTA to /demo. | Every surface card carries its exact Phase 1–4 Readiness Badge; explicitly explains real operational fallbacks (manual waiter entry, 86 sold-out toggle, table transfer, manager-PIN void controls). |
| /demo | Compact header with non-dismissible INTERACTIVE SIMULATION · SAMPLE DATA banner + Guided "Table 05" Story Mode strip → Fullscreen 8-Module Interactive Sandbox (File 06) → Below sandbox: embedded Walk Through This on Your Own Menu form + WhatsApp quick link. | Zero signup wall or email gate blocking the simulator; visitors experience all 8 modules freely before sharing contact details. |
| /pricing | Hero ("Transparent per-outlet pricing—with GST shown honestly") → Monthly/Annual switch + interactive 18% GST Outlay Toggle → 4 tier cards (Founding Pilot Partner, Starter ₹999/mo*, Growth ₹1,799/mo*, Multi-Branch Scale ₹1,499/branch/mo*, 3+ branches) → Transparent Third-Party Pass-Through Table (Counter UPI 0% MDR, Razorpay PG ~2% + GST / Dynamic UPI QR 0.99%, Meta WhatsApp India ₹0.115 utility / ₹0.8631 marketing ex-GST) → Full comparison matrix + Pricing FAQs. | All prices labeled *Indicative Pre-Launch Pricing — Subject to Pilot Validation; shows exact GST-inclusive totals so 5%-GST standalone restaurants see true cash outflow. |
| /for-restaurants | Hero ("Built for busy Indian dine-in floors—and upfront about where we don't fit") → 4 format deep dives (Casual Dining, Cafes & Bakeries, 2–10 Outlet Brands, QSR & Food Courts) → Dedicated "Honest Fit Checklist" stating candidly when to wait or pick another tool today. | Explicitly disqualifies delivery-only Swiggy/Zomato cloud kitchens until Phase 4 and respects printed-menu fine dining. |
| /about | Mission narrative ("Calm software for Friday-night hospitality") → 4 Architectural Pillars (Mumbai ap-south-1, PostgreSQL RLS, Integer Paise, DPDP Consent) → Full 4-Phase Public Roadmap (Phase 0 Complete → Phase 1–4) → Founder & Location block ([FOUNDER_NAME], [PILOT_CITY_TBD]). | Zero inflated team headcounts or fabricated investor logos. |
| /contact | 2-column layout: Left = Intent-switched form (Book 15-Min Walkthrough, Apply for Founding Pilot, General Inquiry); Right = Direct contact card ([CONTACT_EMAIL], WhatsApp click-to-chat, response SLA "Within 1 business day", optional Cal.com slot embed) → Bottom 3-step "What happens next" timeline. | Real connected POST /api/leads handler with Zod, Turnstile, Resend, and durable storage (File 13). |
| /privacy, /terms, /cookies | Plain-language legal policies covering website lead data, DPDP Act 2023 & Rules 2025 rights (access, correction, erasure, [GRIEVANCE_OFFICER_EMAIL]), strict separation of software provider vs. food business operator (FSSAI belongs to restaurant), and privacy-first analytics. | Prominent pre-counsel banner: [Draft Policy Notice: To be finalized and approved by qualified Indian legal counsel prior to paid commercial onboarding.] |
