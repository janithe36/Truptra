export const siteConfig = {
  /** Provisional working brand name (no ® symbol until formal IP India / MCA clearance). */
  brandName: "Truptra",
  pronunciation: "TRUP-traa",
  statusLabel: "Early Access",
  tagline: "One calm operating system for busy dine-in floors, kitchens, and counters.",
  description:
    "India-first Restaurant Operating System uniting live table floor maps, station-wise Kitchen Display, waiter apps, optional zero-signup QR ordering, and GST billing on devices you already own.",

  /**
   * Centralized unconfirmed business & legal placeholders.
   * Update only this file (and src/app/globals.css for visual tokens) after final clearance.
   */
  placeholders: {
    legalEntityName: "[LEGAL_ENTITY_NAME]",
    domain: "[DOMAIN]",
    contactEmail: "[CONTACT_EMAIL]",
    supportEmail: "[SUPPORT_EMAIL]",
    grievanceOfficerEmail: "[GRIEVANCE_OFFICER_EMAIL]",
    whatsappE164: "[WHATSAPP_E164]",
    pilotCity: "[PILOT_CITY_TBD]",
    pilotCohortLimit: "[PILOT_COHORT_LIMIT]",
    pilotOfferTerms: "[PILOT_OFFER_TERMS_TBD]",
    founderName: "[FOUNDER_NAME]",
  },

  /** Normalized public footer notice (zero old codename leaks, zero ® claims). */
  footerNotice:
    "Truptra · Early-Access Product · [LEGAL_ENTITY_NAME] · 0% dine-in commission · Payouts settle directly to your bank.",

  defaultWhatsAppMessage:
    "Hi, I explored Truptra and would like a 15-minute walkthrough for my restaurant.",

  /** Canonical env keys locked to File 11 technical architecture. */
  env: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "",
    whatsappE164: process.env.NEXT_PUBLIC_WHATSAPP_E164 ?? "",
    calEmbedUrl: process.env.NEXT_PUBLIC_CAL_EMBED_URL ?? "",
  },
} as const;

export function isConfiguredValue(value: string | undefined): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  return !(trimmed.startsWith("[") && trimmed.endsWith("]"));
}

export function getDisplayContactEmail(): string {
  return siteConfig.placeholders.contactEmail;
}

export function getDisplaySupportEmail(): string {
  return siteConfig.placeholders.supportEmail;
}

export function getDisplayDomain(): string {
  return isConfiguredValue(siteConfig.env.siteUrl)
    ? siteConfig.env.siteUrl
    : siteConfig.placeholders.domain;
}

/**
 * Returns a valid WhatsApp click-to-chat URL when NEXT_PUBLIC_WHATSAPP_E164 is configured
 * with a valid international digit sequence (10–15 digits). Returns null when unconfigured
 * so the UI never renders a broken wa.me/undefined link.
 */
export function buildWhatsAppUrl(
  message: string = siteConfig.defaultWhatsAppMessage,
): string | null {
  const raw = siteConfig.env.whatsappE164;
  if (!isConfiguredValue(raw)) return null;
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
