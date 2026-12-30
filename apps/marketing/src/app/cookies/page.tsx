import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import {
  LegalPolicyLayout,
  type LegalSection,
} from "@/components/sections/LegalPolicyLayout";

export const metadata: Metadata = {
  title: `Cookie Policy (Draft) | ${siteConfig.brandName}`,
  description:
    "Plain-language Cookie Policy detailing zero ad trackers, zero auth cookies, and strictly necessary browser storage on the Truptra marketing site.",
};

const SECTIONS: readonly LegalSection[] = [
  {
    id: "zero-ad-cookies",
    heading: "1. Zero Advertising or Retargeting Cookies",
    paragraphs: [
      `This Category A marketing website for ${siteConfig.brandName} does not place advertising pixels, third-party retargeting cookies, or social-media tracking scripts on your browser.`,
    ],
  },
  {
    id: "auth-isolation",
    heading: "2. Zero Authentication Cookies on Marketing Routes",
    paragraphs: [
      "Because this marketing property is isolated from the planned multi-tenant Restaurant OS application, visiting public pages never sets staff session cookies or diner QR cookies.",
    ],
  },
  {
    id: "functional-storage",
    heading: "3. Minimal Functional Storage & Security Checks",
    paragraphs: [
      "As interactive capabilities roll out across Phases 3–4, the site may rely strictly on necessary mechanisms:",
    ],
    bullets: [
      "In-memory client state for interactive demo simulations (resets on refresh or via Reset Demo)",
      "Cloudflare Turnstile anti-spam verification token strictly on form pages (Phase 4)",
      "Optional cookieless, non-PII aggregate analytics honoring browser Do-Not-Track settings",
    ],
  },
  {
    id: "managing-preferences",
    heading: "4. Managing Browser Settings & Contact",
    paragraphs: [
      `You can clear or block browser storage at any time via your device browser settings without breaking static marketing content. Questions can be sent to ${siteConfig.placeholders.grievanceOfficerEmail}.`,
    ],
  },
];

export default function CookiesPage() {
  return (
    <LegalPolicyLayout
      title="Cookie Policy (Draft)"
      summary="How this marketing website minimizes cookies and local storage with zero advertising trackers."
      lastUpdatedLabel="Draft · Pre-Counsel"
      sections={SECTIONS}
    />
  );
}
