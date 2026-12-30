import type { BadgeVariant, ComparisonRow } from "@/components/ui";

export type ReadinessStatus =
  | "confirmed"
  | "mvp-dev"
  | "planned-p2"
  | "planned-p3"
  | "roadmap-p4";

export interface CapabilityItem {
  id: number;
  name: string;
  prdRef: string;
  status: ReadinessStatus;
  phaseLabel: string;
  badgeLabel: string;
  badgeVariant: BadgeVariant;
  summary: string;
}

/**
 * Complete 24-item feature readiness registry reconciled verbatim against
 * docs/website-spec/03_FEATURE_READINESS_AND_WEBSITE_STRATEGY.md.
 */
export const CAPABILITY_MATRIX: readonly CapabilityItem[] = [
  {
    id: 1,
    name: "Marketing Website, Simulations & Lead Intake",
    prdRef: "Web Spec",
    status: "confirmed",
    phaseLabel: "Launch",
    badgeLabel: "Available Now",
    badgeVariant: "available",
    summary: "Static B2B SaaS site with clearly labeled sample-data previews and honest pilot intake.",
  },
  {
    id: 2,
    name: "Multi-Tenant Architecture & 40-Table RLS Blueprint",
    prdRef: "Docs",
    status: "confirmed",
    phaseLabel: "Phase 0",
    badgeLabel: "Available Now",
    badgeVariant: "available",
    summary: "Architected from day one for Mumbai cloud (ap-south-1) and PostgreSQL RLS isolation.",
  },
  {
    id: 3,
    name: "Restaurant Onboarding Wizard & 7-Role RBAC",
    prdRef: "M2, RBAC",
    status: "mvp-dev",
    phaseLabel: "Phase 1 (Wks 1–8)",
    badgeLabel: "Core MVP · Phase 1",
    badgeVariant: "mvp-dev",
    summary: "Guided onboarding targeting under 15 minutes with owner, manager, captain, cashier, and kitchen roles.",
  },
  {
    id: 4,
    name: "Floor Plan & Interactive Table Lifecycle",
    prdRef: "M4, M5",
    status: "mvp-dev",
    phaseLabel: "Phase 1 (Wks 1–8)",
    badgeLabel: "Core MVP · Phase 1",
    badgeVariant: "mvp-dev",
    summary: "Zone-based floor map with live table status states, transfers, merges, and service call flags.",
  },
  {
    id: 5,
    name: "Digital Menu, Variants, Allergens & 86 Sold-Out",
    prdRef: "M7",
    status: "mvp-dev",
    phaseLabel: "Phase 1 (Wks 1–8)",
    badgeLabel: "Core MVP · Phase 1",
    badgeVariant: "mvp-dev",
    summary: "Half/Full variants, FSSAI Veg/Non-Veg/Egg & Jain markers, exclusions (No Onion), and instant 86 sync.",
  },
  {
    id: 6,
    name: "Optional Signed QR Ordering & Order Tracker",
    prdRef: "M6, M8",
    status: "mvp-dev",
    phaseLabel: "Phase 1 (Wks 1–8)",
    badgeLabel: "Core MVP · Phase 1",
    badgeVariant: "mvp-dev",
    summary: "Zero-login table QR ordering without forcing diner phone numbers, plus live status tracking.",
  },
  {
    id: 7,
    name: "Order State Machine & Optional Approval Gate",
    prdRef: "M9",
    status: "mvp-dev",
    phaseLabel: "Phase 1 (Wks 1–8)",
    badgeLabel: "Core MVP · Phase 1",
    badgeVariant: "mvp-dev",
    summary: "Revocable signed QR tokens and optional staff approval gate before tickets fire to the kitchen.",
  },
  {
    id: 8,
    name: "Station-Based Kitchen Display System (KDS)",
    prdRef: "M10",
    status: "mvp-dev",
    phaseLabel: "Phase 1 (Wks 1–8)",
    badgeLabel: "Core MVP · Phase 1",
    badgeVariant: "mvp-dev",
    summary: "Automatic routing across Tandoor, Curry, and Drinks stations with dark-mode SLA timers and 52px controls.",
  },
  {
    id: 9,
    name: "Waiter Companion App & Manual Order Fallback",
    prdRef: "M11",
    status: "mvp-dev",
    phaseLabel: "Phase 1 (Wks 1–8)",
    badgeLabel: "Core MVP · Phase 1",
    badgeVariant: "mvp-dev",
    summary: "Service alerts, ready-for-pickup notifications, and 3-tap manual order entry for non-QR guests.",
  },
  {
    id: 10,
    name: "Counter POS, 5%/18% GST & 80mm Print Receipts",
    prdRef: "M12, M13",
    status: "mvp-dev",
    phaseLabel: "Phase 1 (Wks 1–8)",
    badgeLabel: "Core MVP · Phase 1",
    badgeVariant: "mvp-dev",
    summary: "Integer-paise CGST/SGST billing supporting Cash, Counter UPI, and external EDC Card tenders.",
  },
  {
    id: 11,
    name: "Basic Owner Live Overview (Today's Pulse)",
    prdRef: "M16",
    status: "mvp-dev",
    phaseLabel: "Phase 1 (Wks 1–8)",
    badgeLabel: "Core MVP · Phase 1",
    badgeVariant: "mvp-dev",
    summary: "Real-time count of active tables, today's orders, net sales, and average order value.",
  },
  {
    id: 12,
    name: "Razorpay Online UPI/Card & Advanced Split Bill",
    prdRef: "M13",
    status: "planned-p2",
    phaseLabel: "Phase 2 (Wks 9–14)",
    badgeLabel: "Planned · Phase 2",
    badgeVariant: "planned",
    summary: "BYO restaurant Razorpay merchant webhooks with direct bank settlement and online split pay.",
  },
  {
    id: 13,
    name: "Customer CRM, DPDP Consent & Points Loyalty",
    prdRef: "M14, M15",
    status: "planned-p2",
    phaseLabel: "Phase 2 (Wks 9–14)",
    badgeLabel: "Planned · Phase 2",
    badgeVariant: "planned",
    summary: "100% restaurant-owned guest profiles with explicit opt-in consent timestamps and reward rings.",
  },
  {
    id: 14,
    name: "Post-Meal Reviews & Low-Rating Manager Alerts",
    prdRef: "M15, M18",
    status: "planned-p2",
    phaseLabel: "Phase 2 (Wks 9–14)",
    badgeLabel: "Planned · Phase 2",
    badgeVariant: "planned",
    summary: "Instant manager escalation on low guest ratings before issues leave the dining room.",
  },
  {
    id: 15,
    name: "Multi-Branch Central Menu & GSTR-1 CSV Exports",
    prdRef: "M3, M16",
    status: "planned-p2",
    phaseLabel: "Phase 2 (Wks 9–14)",
    badgeLabel: "Planned · Phase 2",
    badgeVariant: "planned",
    summary: "Central publishing, cross-outlet analytics, and GSTR-1 formatted CSV exports for 2–10 outlet brands.",
  },
  {
    id: 16,
    name: "Offline PWA Billing Queue & Local Print Bridge",
    prdRef: "Ops",
    status: "planned-p2",
    phaseLabel: "Phase 2 (Wks 9–14)",
    badgeLabel: "Planned · Phase 2",
    badgeVariant: "planned",
    summary: "Browser-resilient queue and local ESC/POS silent print bridge (never overstated as Day-1 native SQLite).",
  },
  {
    id: 17,
    name: "Event-Driven Automation Engine (Retries & DLQ)",
    prdRef: "M18",
    status: "planned-p3",
    phaseLabel: "Phase 3 (Wks 15–20)",
    badgeLabel: "Planned · Phase 3",
    badgeVariant: "planned",
    summary: "Decoupled background automation so core POS and KDS never depend on connector uptime.",
  },
  {
    id: 18,
    name: "WhatsApp Cloud API Receipts & Win-Back",
    prdRef: "M17, M19",
    status: "planned-p3",
    phaseLabel: "Phase 3 (Wks 15–20)",
    badgeLabel: "Planned · Phase 3",
    badgeVariant: "planned",
    summary: "Meta India pass-through rates disclosed honestly (₹0.1150 utility / ₹0.8631 marketing ex-GST).",
  },
  {
    id: 19,
    name: "Google Sheets Sync, Webhooks & Email/DLT SMS",
    prdRef: "M19, M21",
    status: "planned-p3",
    phaseLabel: "Phase 3 (Wks 15–20)",
    badgeLabel: "Planned · Phase 3",
    badgeVariant: "planned",
    summary: "Optional outbound connectors keeping core floor operations independent of n8n or Sheets.",
  },
  {
    id: 20,
    name: "Internal SaaS Control Plane & Billing",
    prdRef: "M1, M20",
    status: "roadmap-p4",
    phaseLabel: "Phase 4 (Wks 21+)",
    badgeLabel: "Roadmap · Phase 4",
    badgeVariant: "roadmap",
    summary: "Internal platform operations tooling (omitted from customer feature promises).",
  },
  {
    id: 21,
    name: "Recipe-Level Inventory & Food-Cost Variance",
    prdRef: "Ph4",
    status: "roadmap-p4",
    phaseLabel: "Phase 4 (Wks 21+)",
    badgeLabel: "Roadmap · Phase 4",
    badgeVariant: "roadmap",
    summary: "ABC kitchen staples, simulated recipe auto-deduction, and theoretical vs. actual variance alerts.",
  },
  {
    id: 22,
    name: "Takeaway Pre-Order Portal & Demo Storefront",
    prdRef: "Ph4",
    status: "roadmap-p4",
    phaseLabel: "Phase 4 (Wks 21+)",
    badgeLabel: "Roadmap · Phase 4",
    badgeVariant: "roadmap",
    summary: "Tracked separately as a decoupled Category B offering — excluded from this SaaS marketing site.",
  },
  {
    id: 23,
    name: "Swiggy / Zomato / ONDC Sync & Tally Export",
    prdRef: "Out of MVP",
    status: "roadmap-p4",
    phaseLabel: "Phase 4+",
    badgeLabel: "Roadmap · Phase 4+",
    badgeVariant: "roadmap",
    summary: "Direct aggregator order injection is NOT in Phase 1 MVP. Delivery-heavy cloud kitchens should wait for Phase 4+.",
  },
  {
    id: 24,
    name: "Post-Phase 4 Experiments (Excluded From Pitch)",
    prdRef: "Out of MVP",
    status: "roadmap-p4",
    phaseLabel: "Post-Phase 4",
    badgeLabel: "Roadmap · Later",
    badgeVariant: "roadmap",
    summary: "Non-essential extras such as wait-time mini-games and hotel PMS links stay out of core positioning.",
  },
] as const;

export interface ProductSurface {
  id: string;
  title: string;
  eyebrow: string;
  badgeLabel: string;
  badgeVariant: BadgeVariant;
  description: string;
  highlights: readonly string[];
  deviceNote: string;
  darkPreview?: boolean;
}

export const PRODUCT_SURFACES: readonly ProductSurface[] = [
  {
    id: "guest-qr",
    eyebrow: "Surface 01",
    title: "Optional Zero-Login Guest QR Menu",
    badgeLabel: "Core MVP · Phase 1",
    badgeVariant: "mvp-dev",
    description:
      "Diners scan a revocable, signed table QR token to browse categories, Veg/Jain filters, allergen tags, and Half/Full options—with zero forced phone number login and zero app download.",
    highlights: [
      "FSSAI-aligned Veg, Non-Veg, Egg & Jain dietary markers",
      "Modifiers, exclusions (No Onion ₹0), and add-ons (Extra Butter +₹30)",
      "Live order tracker plus Call Waiter, Water, or Bill requests",
      "Instant hiding/disabling when kitchen marks a dish 86 Sold Out",
    ],
    deviceNote: "Runs in any mobile browser (375px+ Android & iOS)",
  },
  {
    id: "floor-map",
    eyebrow: "Surface 02",
    title: "Live Table Floor Map & Lifecycle",
    badgeLabel: "Core MVP · Phase 1",
    badgeVariant: "mvp-dev",
    description:
      "See Main Hall, Garden Deck, or mezzanine zones at a glance. Every table combines color, icon, and explicit text states so hosts and captains spot delays or water requests instantly.",
    highlights: [
      "Explicit states: Available, Browsing, New Order, Cooking, Eating, Needs Help, Bill Due, Cleaning",
      "Slide-over Action Drawer to send orders, resolve calls, or mark clean",
      "Fast table transfers (e.g., T5 → T8) and running order timers",
      "Zero accidental double-seating during peak Saturday dinner turns",
    ],
    deviceNote: "Ideal on a 10\" landscape Android tablet or host screen",
  },
  {
    id: "station-kds",
    eyebrow: "Surface 03",
    title: "Station-Wise Dark-Mode Kitchen Display (KDS)",
    badgeLabel: "Core MVP · Phase 1",
    badgeVariant: "dark-info",
    description:
      "Built for bright, hot Indian kitchens—high-contrast matte charcoal (#0C0D10) automatically splits one guest order across Tandoor, Curry, and Drinks stations with bold modifier pills.",
    highlights: [
      "Color + text SLA timers (<5m green, 5–10m amber, >10m red overdue)",
      "52px-tall grease-friendly buttons: Start Cooking → Mark Ready → Bump",
      "10-second Recall undo and one-tap 86 Sold Out syncing to QR menus",
      "Included inside core dine-in pricing—never locked in a paid KDS add-on",
    ],
    deviceNote: "Mounted 10\"–15\" Android tablet or browser TV display",
    darkPreview: true,
  },
  {
    id: "waiter-app",
    eyebrow: "Surface 04",
    title: "One-Handed Waiter Companion App",
    badgeLabel: "Core MVP · Phase 1",
    badgeVariant: "mvp-dev",
    description:
      "Ensures older guests, families, and anyone preferring a printed menu receive identical speed and care. Captains handle service alerts and fire manual orders into the exact same KDS queue.",
    highlights: [
      "Pinned live alerts strip for Water Requested and Curry Ready pickups",
      "3-tap manual order entry for non-QR tables with full modifiers",
      "Optional Staff Approval Gate to prevent spoofed or prank QR orders",
      "Designed for one-handed portrait operation on affordable Android phones",
    ],
    deviceNote: "Any existing Android or iOS smartphone (no proprietary handhelds)",
  },
  {
    id: "gst-pos",
    eyebrow: "Surface 05",
    title: "Counter POS & Integer-Paise GST Billing",
    badgeLabel: "Core MVP · Phase 1",
    badgeVariant: "mvp-dev",
    description:
      "Multi-round orders merge into one clean CGST/SGST tax invoice computed strictly in integer paise—eliminating ₹0.01 rounding drift during peak checkout splits.",
    highlights: [
      "5% standalone (2.5% + 2.5%) and 18% hotel specified premises (9% + 9%) modes",
      "Proportional discount allocation (>10% triggers Manager PIN gate)",
      "Equal & Mixed UPI + Cash splits with voluntary service charge OFF by default",
      "Browser-printable 58mm/80mm thermal tax receipts (INV format)",
    ],
    deviceNote: "Existing Windows/Mac counter PC, tablet, or USB/LAN thermal printer",
  },
  {
    id: "owner-analytics",
    eyebrow: "Surface 06",
    title: "Owner Live Overview & Deep Analytics",
    badgeLabel: "Core MVP Today · Phase 2 Deep",
    badgeVariant: "planned",
    description:
      "Phase 1 ships Today's Live Pulse (active tables, orders, net sales, AOV). Phase 2 adds multi-day trends, payment mix breakdowns, void/discount audits, and GSTR-1 CSV column exports.",
    highlights: [
      "Live KPI updates immediately when counter POS settles a bill (Phase 1)",
      "Hourly revenue bar chart and UPI / Card / Cash mix (Phase 2 Planned)",
      "Void & discount audit trail tied to staff role permissions (Phase 2 Planned)",
      "Accounting-ready GSTR-1 CSV export preview (Phase 2 Planned)",
    ],
    deviceNote: "Accessible from owner phone, laptop, or counter desktop",
  },
  {
    id: "security-integrations",
    eyebrow: "Surface 07",
    title: "Security, DPDP Ownership & Roadmap Connectors",
    badgeLabel: "Phase 0 Blueprint · Phases 2–4",
    badgeVariant: "roadmap",
    description:
      "Multi-tenant isolation designed from day one on Mumbai cloud (ap-south-1) with PostgreSQL Row-Level Security, 100% restaurant-owned guest data, and clearly staged third-party connectors.",
    highlights: [
      "India data residency plan (ap-south-1) & RLS multi-tenant boundaries",
      "Razorpay BYO merchant account (Phase 2) — funds settle straight to your bank",
      "Meta WhatsApp Cloud API & Google Sheets sync (Phase 3 Planned)",
      "Swiggy / Zomato / ONDC direct sync explicitly on Phase 4+ roadmap",
    ],
    deviceNote: "Core POS & KDS never depend on external automation uptime",
  },
] as const;

export interface HardwareItem {
  title: string;
  detail: string;
  compatibility: string;
}

export const BYOD_HARDWARE_GUIDE: readonly HardwareItem[] = [
  {
    title: "Counter Billing Screen",
    detail: "Use the Windows PC, laptop, Mac, or Chromebook already at your cash desk.",
    compatibility: "Chrome / Edge latest (zero mandatory proprietary terminal)",
  },
  {
    title: "Kitchen Display (KDS)",
    detail: "Mount a 10\"–15\" Android tablet, iPad, or landscape monitor inside the kitchen.",
    compatibility: "Browser fullscreen mode with 52px touch targets",
  },
  {
    title: "Waiter Smartphones",
    detail: "Run the Waiter App on existing staff phones or budget Android devices (≤₹15,000).",
    compatibility: "Portrait 360px+ touch layout, ≥44px tap areas",
  },
  {
    title: "58mm / 80mm Thermal Printers",
    detail: "Phase 1 prints via standard browser dialog; Phase 2 adds a local silent ESC/POS bridge.",
    compatibility: "USB, Ethernet LAN, or Wi-Fi 58mm/80mm GST receipt printers",
  },
] as const;

export interface FormatProfile {
  id: "casual-dining" | "cafes" | "multi-outlet" | "qsr";
  label: string;
  shortLabel: string;
  imagePath: string;
  imageAlt: string;
  readinessLabel: string;
  readinessVariant: BadgeVariant;
  idealTables: string;
  headline: string;
  description: string;
  workflows: readonly string[];
  hardwareChips: readonly string[];
  honestNote: string;
}

export const RESTAURANT_FORMATS: readonly FormatProfile[] = [
  {
    id: "casual-dining",
    label: "Casual Dining",
    shortLabel: "Casual Dining",
    imagePath: "/images/formats/casual-dining.svg",
    imageAlt: "Architectural illustration of a warmly lit Indian casual dining floor with zoned tables T1 to T6",
    readinessLabel: "Primary Beachhead · Phase 1",
    readinessVariant: "mvp-dev",
    idealTables: "15–60 tables",
    headline: "Built for multi-round Indian family and group dining.",
    description:
      "Starters, mains, extra naans, desserts, and split UPI checkouts flow through one calm table record while Tandoor and Curry stations cook in parallel.",
    workflows: [
      "Printed menus + Waiter App stay co-equal alongside optional table QR",
      "Multi-round add-ons merge automatically into one final GST invoice",
      "Fast equal or mixed UPI + Cash splitting at peak Saturday close",
    ],
    hardwareChips: ["Existing Counter PC", "Android KDS Tablet", "Waiter Phones", "80mm Thermal Printer"],
    honestNote: "Ideal core fit for our Phase 1 Founding Pilot Cohort.",
  },
  {
    id: "cafes",
    label: "Cafes & Bakeries",
    shortLabel: "Cafes",
    imagePath: "/images/formats/cafes-bakeries.svg",
    imageAlt: "Architectural illustration of a modern neighborhood cafe bar with espresso station and seating",
    readinessLabel: "Primary Beachhead · Phase 1",
    readinessVariant: "mvp-dev",
    idealTables: "8–35 seats",
    headline: "Fast drink routing and zero-friction repeat table orders.",
    description:
      "Keep baristas focused on espresso and cold brews while kitchen snacks route separately—without forcing guests to give up their phone number just to read your menu.",
    workflows: [
      "Separate Bar/Drinks vs. Hot Kitchen KDS tickets from one order",
      "Quick customization notes (oat milk, extra shot, less sugar)",
      "One-tap Call Bill and guest Wi-Fi copy modal inside QR tracker",
    ],
    hardwareChips: ["Counter iPad / PC", "Barista Display", "58mm/80mm Printer"],
    honestNote: "If you run a tiny 4-table kiosk with zero kitchen prep, a simpler free counter app may suffice today.",
  },
  {
    id: "multi-outlet",
    label: "2–10 Outlet Brands",
    shortLabel: "Multi-Outlet",
    imagePath: "/images/formats/multi-outlet.svg",
    imageAlt: "Architectural illustration representing synchronized floor operations across multiple restaurant branches",
    readinessLabel: "Central Controls · Phase 2",
    readinessVariant: "planned",
    idealTables: "3–10 dine-in branches",
    headline: "Outgrowing basic counter apps without enterprise lock-in.",
    description:
      "Standardize dine-in operations across growing regional brands while keeping per-branch pricing transparent and avoiding ₹50,000–₹2,00,000+ legacy enterprise contracts.",
    workflows: [
      "Phase 1 runs each outlet cleanly with role-based permissions",
      "Phase 2 adds central menu publishing and cross-branch roll-up analytics",
      "Indicative Scale rate: ₹1,499/branch/mo* (+ 18% GST, min 3 branches)",
    ],
    hardwareChips: ["BYOD Per Branch", "Role-Based Owner View", "GSTR-1 Export (Phase 2)"],
    honestNote: "Multi-branch central menu & roll-up dashboards are Planned · Phase 2, not live today.",
  },
  {
    id: "qsr",
    label: "QSR & Food Courts",
    shortLabel: "QSR & Food Courts",
    imagePath: "/images/formats/qsr-food-courts.svg",
    imageAlt: "Architectural illustration of a high-throughput quick-service counter and kitchen pass",
    readinessLabel: "Selective Fit · Phase 1",
    readinessVariant: "mvp-dev",
    idealTables: "Fast counter + pickup",
    headline: "High-speed Walk-In billing paired with station KDS.",
    description:
      "Great for dine-in QSRs and food-court brands that need crisp counter GST billing, instant 86 sold-out toggles, and split kitchen station queues without bulky add-on software.",
    workflows: [
      "Walk-In Parcel mode inside Counter POS for rapid counter queues",
      "86 Sold Out immediately greys out exhausted items on digital menus",
      "Optional table QR only where sit-down service helps turn tables faster",
    ],
    hardwareChips: ["Touchscreen Counter PC", "Kitchen Monitor", "80mm Thermal Printer"],
    honestNote: "If 70%+ of your volume comes from Swiggy/Zomato, wait for Phase 4+ direct aggregator sync.",
  },
] as const;

export const FAIR_COMPARISON_ROWS: readonly ComparisonRow[] = [
  {
    criteria: "Station KDS Inclusion",
    truptra: { status: "yes", label: "Included in core dine-in plan (Phase 1)" },
    legacyBundles: { status: "partial", label: "Often billed as a separate add-on bundle" },
    basicCounter: { status: "no", label: "Frequently omitted on free or entry tiers" },
  },
  {
    criteria: "Optional Zero-Signup QR + Waiter Sync",
    truptra: { status: "yes", label: "No forced phone login; co-equal Waiter App" },
    legacyBundles: { status: "partial", label: "Available via extra captain / QR modules" },
    basicCounter: { status: "partial", label: "Basic static QR on select plans; limited sync" },
  },
  {
    criteria: "GST & Pricing Transparency",
    truptra: { status: "yes", label: "Pre-GST + 18% GST total shown upfront" },
    legacyBundles: { status: "no", label: "Often quote-gated after sales demos" },
    basicCounter: { status: "yes", label: "Clear published flat INR rates" },
  },
  {
    criteria: "Hardware Lock-In (BYOD)",
    truptra: { status: "yes", label: "Runs on phones, tablets & printers you own" },
    legacyBundles: { status: "partial", label: "Broad support; some prefer partner hardware" },
    basicCounter: { status: "yes", label: "Usually runs on Windows or Android devices" },
  },
  {
    criteria: "Guest Data Ownership (DPDP)",
    truptra: { status: "yes", label: "100% restaurant-owned with opt-in consent" },
    legacyBundles: { status: "partial", label: "Check vendor CRM terms per agreement" },
    basicCounter: { status: "partial", label: "Minimal CRM / consent ledger tooling" },
  },
  {
    criteria: "Onboarding & Support Access",
    truptra: { status: "yes", label: "Direct founder-led WhatsApp pilot support" },
    legacyBundles: { status: "partial", label: "Large ticket queues reported at scale" },
    basicCounter: { status: "partial", label: "Self-serve docs or chat-only support" },
  },
  {
    criteria: "Contract & Aggregator Scope",
    truptra: { status: "yes", label: "No lock-in; Swiggy/Zomato Phase 4+ roadmap" },
    legacyBundles: { status: "yes", label: "Mature live Swiggy/Zomato & Tally sync" },
    basicCounter: { status: "partial", label: "Varies; lighter dine-in workflow depth" },
  },
] as const;

export interface TrustPillar {
  monoTag: string;
  title: string;
  description: string;
}

export const TRUST_PILLARS: readonly TrustPillar[] = [
  {
    monoTag: "ap-south-1 · Mumbai",
    title: "India Data Hosting",
    description:
      "Architected from day one for AWS Mumbai region (ap-south-1) to keep latency low for Indian dine-in floors and retain operational data inside India.",
  },
  {
    monoTag: "PostgreSQL RLS",
    title: "Hard Multi-Tenant Isolation",
    description:
      "Row-Level Security boundaries ensure each restaurant outlet strictly accesses only its own menus, bills, staff roles, and guest records.",
  },
  {
    monoTag: "Integer Paise Math",
    title: "Audit-Ready GST Totals",
    description:
      "Every dish total, proportional discount, CGST/SGST split, and split-bill remainder computes in exact integer paise (₹1.00 = 100 paise) — zero floating-point drift.",
  },
  {
    monoTag: "DPDP-First Consent",
    title: "100% Restaurant-Owned Data",
    description:
      "Aligned in design to India's DPDP Act 2023 & Rules 2025. Guests never share phone numbers just to view menus; Razorpay hosted checkout keeps raw card data off our servers.",
  },
] as const;

export interface RoadmapColumn {
  id: string;
  phaseTitle: string;
  statusTag: string;
  badgeVariant: BadgeVariant;
  topAccentClass: string;
  items: readonly string[];
}

export const ROADMAP_COLUMNS: readonly RoadmapColumn[] = [
  {
    id: "phase-1",
    phaseTitle: "Phase 1 · Core Dine-In MVP",
    statusTag: "Building for Pilot Cohort",
    badgeVariant: "mvp-dev",
    topAccentClass: "border-t-4 border-t-[#1D4ED8]",
    items: [
      "Onboarding wizard & 7-role RBAC",
      "Floor Plan & Table Lifecycle (T1–T10+)",
      "Menu variants, allergens, Jain & 86 toggle",
      "Optional signed QR ordering (zero login)",
      "Order state machine & optional approval gate",
      "Station-wise Dark-Mode KDS",
      "Waiter App (alerts + manual entry)",
      "Counter POS, 5%/18% GST & 80mm print",
      "Basic Today's Live Overview",
    ],
  },
  {
    id: "phase-2-3",
    phaseTitle: "Phases 2–3 · Growth & Automation",
    statusTag: "Planned Next",
    badgeVariant: "planned",
    topAccentClass: "border-t-4 border-t-[#B45309]",
    items: [
      "Razorpay BYO online UPI/Card & split pay",
      "Customer CRM, DPDP consent & points loyalty",
      "5-star feedback & low-rating manager alerts",
      "Multi-branch menu & GSTR-1 CSV exports",
      "Offline PWA queue & local print bridge",
      "Event-driven retries & DLQ automation",
      "WhatsApp Cloud API (transparent Meta rates)",
      "Google Sheets sync, webhooks & email/SMS",
    ],
  },
  {
    id: "phase-4",
    phaseTitle: "Phase 4+ · Future Roadmap",
    statusTag: "Not Live Today",
    badgeVariant: "roadmap",
    topAccentClass: "border-t-4 border-t-[#6B6B6B]",
    items: [
      "Recipe-level inventory & wastage variance",
      "Takeaway pre-order portal",
      "Optional Category B restaurant website add-on",
      "Swiggy / Zomato / ONDC direct order sync",
      "Tally accounting export integration",
    ],
  },
] as const;

export const SIMULATOR_MODULE_INDEX = [
  { num: 1, title: "POS Billing", status: "Core MVP · Phase 1", variant: "mvp-dev" as BadgeVariant, note: "5%/18% GST, Manager PIN, Equal & Mixed splits, 80mm thermal invoice" },
  { num: 2, title: "Table Floor Map", status: "Core MVP · Phase 1", variant: "mvp-dev" as BadgeVariant, note: "Main Hall & Garden Deck, live statuses, transfer T5 → T8 drawer" },
  { num: 3, title: "QR Ordering", status: "Core MVP · Phase 1", variant: "mvp-dev" as BadgeVariant, note: "375px zero-login frame, Veg/Jain filters, live status tracker" },
  { num: 4, title: "Kitchen Display (KDS)", status: "Core MVP · Phase 1", variant: "mvp-dev" as BadgeVariant, note: "Dark Mode #0C0D10, station splits, SLA timers, 86 Sold Out sync" },
  { num: 5, title: "Waiter App", status: "Core MVP · Phase 1", variant: "mvp-dev" as BadgeVariant, note: "Live alerts strip, 3-tap manual entry, approval-gate toggle" },
  { num: 6, title: "Analytics", status: "Core MVP Today · Ph 2 Deep", variant: "planned" as BadgeVariant, note: "Live Today KPIs, payment mix, hourly chart, GSTR-1 CSV preview" },
  { num: 7, title: "CRM & Loyalty", status: "Planned · Phase 2", variant: "planned" as BadgeVariant, note: "DPDP opt-in consent ledger, points ring, WhatsApp rate calc" },
  { num: 8, title: "Inventory", status: "Roadmap · Phase 4 Preview", variant: "roadmap" as BadgeVariant, note: "ABC staples, recipe deduction & food-cost variance alerts" },
] as const;
