import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import {
  LegalPolicyLayout,
  type LegalSection,
} from "@/components/sections/LegalPolicyLayout";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Draft Privacy Policy (DPDP Act 2023) | Ziyavo SaaS",
  description:
    "Plain-language draft Privacy Policy aligned to India's DPDP Act 2023 & Rules 2025, separating restaurant Data Fiduciary duties from Ziyavo's role.",
  alternates: { canonical: "/privacy" },
};

const grievanceContact = siteConfig.placeholders.grievanceOfficerEmail
  ? `at ${siteConfig.placeholders.grievanceOfficerEmail}`
  : "via the Contact page inquiry form";
const generalContact = siteConfig.placeholders.contactEmail
  ? ` (general inquiries: ${siteConfig.placeholders.contactEmail})`
  : "";

const SECTIONS: readonly LegalSection[] = [
  {
    id: "role-separation",
    heading: "1. Clear Role Separation (Data Fiduciary vs. Software Provider)",
    paragraphs: [
      `This draft policy describes how ${siteConfig.placeholders.legalEntityName} handles personal data collected through this marketing website and explains our planned architecture for future restaurant software accounts.`,
      "For future Restaurant OS deployments, each participating restaurant remains the independent Data Fiduciary responsible for its dining guests, menu disclosures, FSSAI food-safety obligations, allergen accuracy, and lawful notices inside its venue. Ziyavo acts strictly as a technology processor acting on the restaurant's documented instructions.",
    ],
  },
  {
    id: "website-data",
    heading: "2. Information Collected on This Marketing Website",
    paragraphs: [
      "Browsing this website and exploring sample-data interactive demos require zero login and collect zero diner phone numbers.",
    ],
    bullets: [
      "Inquiry and pilot forms collect only voluntarily submitted business details: name, restaurant name, +91 phone, email, city, format, and inquiry notes.",
      "Anti-spam metadata (Cloudflare Turnstile verification token and rate-limit IP hash) is processed solely to prevent automated abuse.",
      "We do not operate third-party advertising pixels or cross-site behavioral trackers on this site.",
    ],
  },
  {
    id: "dpdp-rights",
    heading: "3. Your Rights Under India's DPDP Act 2023 & Rules 2025",
    paragraphs: [
      "In preparation for India's Digital Personal Data Protection (DPDP) Rules 2025 compliance timeline, individuals interacting with Ziyavo can request:",
    ],
    bullets: [
      "Summary access to personal data processed about them",
      "Correction, completion, or updating of inaccurate contact details",
      "Erasure of inquiry data no longer required for the stated purpose",
      "Withdrawal of marketing consent at any time without penalty",
    ],
  },
  {
    id: "storage-security",
    heading: "4. Hosting Region & Security Architecture",
    paragraphs: [
      "Ziyavo's production Restaurant OS platform is architected for hosting in AWS Mumbai (ap-south-1) with PostgreSQL Row-Level Security isolating every restaurant tenant's records. Raw payment card numbers are never stored on Ziyavo servers; hosted payment checkout runs through Razorpay in Phase 2+.",
      "This draft does not claim external ISO, SOC, or PCI-DSS certifications prior to formal audit completion.",
    ],
  },
  {
    id: "grievance",
    heading: "5. Grievance & Privacy Contact",
    paragraphs: [
      `For privacy questions, consent withdrawal, or erasure requests, reach our Grievance Officer ${grievanceContact}${generalContact}. Final statutory postal address and named Grievance Officer details will be published upon incorporation prior to paid commercial launch.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />
      <LegalPolicyLayout
        title="Privacy Policy (DPDP Draft)"
        summary="Plain-language disclosure covering this B2B SaaS marketing site and our planned DPDP Act 2023 / Rules 2025 data-ownership model."
        lastUpdatedLabel="Draft · Pre-Counsel"
        sections={SECTIONS}
      />
    </>
  );
}
