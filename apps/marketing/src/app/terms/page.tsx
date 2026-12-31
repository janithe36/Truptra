import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import {
  LegalPolicyLayout,
  type LegalSection,
} from "@/components/sections/LegalPolicyLayout";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Draft Terms of Service & Pre-Launch Terms | Truptra",
  description:
    "Plain-language draft Terms of Service for the Truptra marketing site, clarifying early-access status, sample data, and restaurant FSSAI duties.",
  alternates: { canonical: "/terms" },
};

const SECTIONS: readonly LegalSection[] = [
  {
    id: "pre-launch-status",
    heading: "1. Early-Access Status & Provisional Brand Notice",
    paragraphs: [
      `${siteConfig.brandName} is operated as an early-access software product pending final legal entity incorporation (${siteConfig.placeholders.legalEntityName}) and formal trademark registration. Features labeled "Core MVP · Phase 1", "Planned · Phase 2/3", or "Roadmap · Phase 4+" reflect our honest development schedule and are not binding commitments of live availability today.`,
    ],
  },
  {
    id: "simulations",
    heading: "2. Interactive Simulations & Sample Data",
    paragraphs: [
      'Every product preview, table floor map, menu item, thermal invoice (e.g. "Zaika Spice Kitchen"), and analytics chart shown on this website runs purely on fictional sample data for evaluation purposes. No real food orders, real GST tax filings, or live payment settlements are executed on this marketing site.',
    ],
  },
  {
    id: "indicative-pricing",
    heading: "3. Indicative Pricing & GST Disclosures",
    paragraphs: [
      "All INR prices published prior to general commercial availability are indicative pre-launch hypotheses subject to pilot cohort validation. Applicable Indian GST (currently 18% on SaaS software subscriptions) is shown separately alongside GST-inclusive cash totals. Voluntary restaurant service charges remain OFF by default in software designs.",
    ],
  },
  {
    id: "fssai-responsibility",
    heading: "4. Restaurant Operational & FSSAI Responsibility",
    paragraphs: [
      "Truptra supplies restaurant operations software only. Each participating restaurant remains solely responsible for:",
    ],
    bullets: [
      "Maintaining valid FSSAI licenses, GSTIN registrations, and statutory tax filings",
      "Ensuring accurate menu pricing, dietary markers (Veg / Non-Veg / Egg / Jain), and allergen disclosures",
      "Food preparation safety, service-charge compliance, and direct consumer order fulfillment",
      "Payment gateway KYC and merchant account settlement directly through Razorpay or UPI banks",
    ],
  },
  {
    id: "no-lock-in",
    heading: "5. Acceptable Use & Future Pilot Agreements",
    paragraphs: [
      "Formal pilot cohort terms, SLAs, data-export guarantees, and a Restaurant Data Processing Agreement (DPA) will be executed separately in writing with qualified Indian legal counsel review before paid onboarding begins.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms of Service", path: "/terms" },
        ])}
      />
      <LegalPolicyLayout
        title="Terms of Service (Draft)"
        summary="Clear pre-launch website terms separating Truptra's SaaS technology role from restaurant FSSAI, tax, and guest dining obligations."
        lastUpdatedLabel="Draft · Pre-Counsel"
        sections={SECTIONS}
      />
    </>
  );
}
