import { siteConfig } from "./site";

export type BillingCycle = "monthly" | "annual";

export interface IndicativePlan {
  id: "founding-pilot" | "starter" | "growth" | "scale";
  name: string;
  badge?: string;
  subtitle: string;
  featured?: boolean;
  isCustom?: boolean;
  unitLabel: string;
  /** Pre-GST monthly price in integer paise (₹1.00 = 100 paise). */
  monthlyPaise: number;
  /** Pre-GST annual price in integer paise (2 months free vs 12× monthly). */
  annualPaise: number;
  footnote?: string;
  features: readonly string[];
  ctaLabel: string;
  ctaHref: string;
}

export const INDICATIVE_PRICING_DISCLAIMER =
  "Indicative pre-launch SaaS tiers subject to validation with our Founding Pilot Cohort. Because standalone Indian restaurants on 5% GST cannot claim Input Tax Credit on software GST, we always display both pre-GST and total GST-inclusive costs upfront.";

export const SAAS_GST_RATE_PERCENT = 18;

/** Meta WhatsApp Business Platform India rates in integer sub-paise (1 unit = ₹0.0001). */
export const PASS_THROUGH_RATES = {
  counterUpiMdr: "₹0 / 0% MDR (direct to your bank)",
  razorpayStandardPg: "~2% + GST (merchant's own Razorpay account)",
  razorpayDynamicUpiQr: "0.99% (indicative; settled directly to restaurant bank)",
  whatsappUtilityUnits: 1_150, // ₹0.1150 per utility message ex-GST
  whatsappMarketingUnits: 8_631, // ₹0.8631 per marketing message ex-GST
} as const;

export const INDICATIVE_PLANS: readonly IndicativePlan[] = [
  {
    id: "founding-pilot",
    name: "Founding Pilot Partner",
    badge: "Active Now",
    subtitle: `Limited to ${siteConfig.placeholders.pilotCohortLimit} dine-in restaurants and cafes in ${siteConfig.placeholders.pilotCity}.`,
    featured: true,
    isCustom: true,
    unitLabel: "pilot terms",
    monthlyPaise: 0,
    annualPaise: 0,
    footnote: siteConfig.placeholders.pilotOfferTerms,
    features: [
      "Hands-on menu digitization & table QR setup",
      "Direct founder WhatsApp support channel",
      "Full Phase 1 Core MVP dine-in stack as it rolls out",
      "Shape Phase 2–3 priorities directly with the builders",
      "Zero long-term lock-in or early termination fees",
    ],
    ctaLabel: "Apply for Pilot Cohort",
    ctaHref: "/contact?intent=pilot",
  },
  {
    id: "starter",
    name: "Starter Dine-In",
    badge: "Indicative",
    subtitle: "Independent cafes and casual dining rooms up to 20 tables.",
    unitLabel: "per outlet",
    monthlyPaise: 99_900, // ₹999.00
    annualPaise: 999_000, // ₹9,990.00 (2 months free)
    footnote: "Up to 20 tables · Indicative pre-launch pricing",
    features: [
      "Floor Map & Table Lifecycle (Phase 1 Core MVP)",
      "Station-wise Dark-Mode KDS (Phase 1 Core MVP)",
      "Waiter Companion App + Manual Entry (Phase 1)",
      "Optional Zero-Signup QR Ordering (Phase 1)",
      "5% / 18% GST Counter POS & 80mm Prints (Phase 1)",
      "Today's Live Overview Dashboard (Phase 1)",
    ],
    ctaLabel: "Book a 15-Min Walkthrough",
    ctaHref: "/contact?intent=demo",
  },
  {
    id: "growth",
    name: "Growth Dine-In",
    badge: "Indicative",
    subtitle: "High-volume dining rooms ready for CRM, analytics, and automation.",
    unitLabel: "per outlet",
    monthlyPaise: 179_900, // ₹1,799.00
    annualPaise: 1_799_000, // ₹17,990.00 (2 months free)
    footnote: "Unlimited tables · Indicative pre-launch pricing",
    features: [
      "Everything in Starter Dine-In (unlimited tables)",
      "Razorpay Online UPI/Card & Split Pay (Planned · Phase 2)",
      "Customer CRM, DPDP Consent & Loyalty (Planned · Phase 2)",
      "Deep Analytics & GSTR-1 CSV Exports (Planned · Phase 2)",
      "Offline PWA Queue & Local Print Bridge (Planned · Phase 2)",
      "WhatsApp & Google Sheets Connectors (Planned · Phase 3)",
    ],
    ctaLabel: "Apply for Pilot Cohort",
    ctaHref: "/contact?intent=pilot",
  },
  {
    id: "scale",
    name: "Multi-Branch Scale",
    badge: "Planned · Phase 2",
    subtitle: "Emerging 3–10 outlet dine-in brands outgrowing basic counter apps.",
    unitLabel: "per branch",
    monthlyPaise: 149_900, // ₹1,499.00 / branch / mo
    annualPaise: 1_499_000, // ₹14,990.00 / branch / yr
    footnote: "Minimum 3 branches · Indicative pre-launch pricing",
    features: [
      "Everything in Growth Dine-In across branches",
      "Central Menu Publishing & Price Overrides (Phase 2)",
      "Cross-Outlet Owner Roll-Up Dashboard (Phase 2)",
      "Role-Based Multi-Branch Permissions (Phase 2)",
      "Priority Onboarding & Migration Assistance",
    ],
    ctaLabel: "Discuss Multi-Branch Fit",
    ctaHref: "/contact?intent=demo",
  },
] as const;
