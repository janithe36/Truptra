const legalEntityName =
  process.env.NEXT_PUBLIC_LEGAL_ENTITY_NAME?.trim() ||
  "Ziyavo (Early-Access Software Initiative — India)";

export const siteConfig = {
  /** Provisional working brand name (no ® symbol until formal IP India / MCA clearance). */
  brandName: "Ziyavo",
  pronunciation: "zee-YAA-voh",
  statusLabel: "Early Access",
  tagline: "One calm operating system for busy dine-in floors, kitchens, and counters.",
  description:
    "India-first Restaurant Operating System uniting live table floor maps, station-wise Kitchen Display, waiter apps, optional zero-signup QR ordering, and GST billing on devices you already own.",

  /**
   * Centralized launch-ready, env-overridable business defaults (zero raw bracket placeholders).
   * Update only this file (and src/app/globals.css for visual tokens) after final clearance.
   */
  placeholders: {
    legalEntityName,
    domain: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "your deployed domain",
    contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "",
    supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || "",
    grievanceOfficerEmail: process.env.NEXT_PUBLIC_GRIEVANCE_EMAIL?.trim() || "",
    whatsappE164: process.env.NEXT_PUBLIC_WHATSAPP_E164?.trim() || "",
    pilotCity: "Pune",
    pilotCorridors: [
      "Baner",
      "Balewadi",
      "Wakad",
      "Hinjewadi",
      "Koregaon Park",
      "Viman Nagar",
      "Aundh",
    ] as const,
    pilotCohortLimit: "First 10 Founding Dine-In Outlets in Pune",
    pilotOfferTerms:
      "₹2,000 refundable onboarding token · Full hands-on setup · ₹1,799/mo (or ₹17,990/yr) locked post-pilot only if you continue",
    founderName:
      process.env.NEXT_PUBLIC_FOUNDER_NAME?.trim() || "Ziyavo Founding Team (Pune, India)",
  },

  /** Normalized public footer notice (zero old codename leaks, zero ® claims, zero brackets). */
  footerNotice: `Ziyavo · Early-Access Product · ${legalEntityName} · 0% dine-in commission · Payouts settle directly to your bank.`,

  defaultWhatsAppMessage:
    "Hi, I explored Ziyavo and would like a 15-minute walkthrough for my restaurant.",

  menuPhotoWhatsAppMessage:
    "Hi Ziyavo team! I'd like to share a photo of my printed menu so you can preload 10 of my dishes for a live floor-to-kitchen demo.",

  /** Canonical env keys locked to technical architecture. */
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
    : "Ziyavo (early access)";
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
