import { isConfiguredValue, siteConfig } from "@/config/site";
import type { FaqItem } from "@/components/ui";

export function getCanonicalSiteOrigin(): string {
  const configured = siteConfig.env.siteUrl;
  if (isConfiguredValue(configured) && /^https?:\/\//.test(configured)) {
    return configured.replace(/\/$/, "");
  }
  return "https://example.invalid";
}

export function buildOrganizationJsonLd() {
  const origin = getCanonicalSiteOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brandName,
    url: origin,
    description: siteConfig.description,
    areaServed: "IN",
  };
}

export function buildWebSiteJsonLd() {
  const origin = getCanonicalSiteOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.brandName,
    url: origin,
    inLanguage: "en-IN",
  };
}

/**
 * SoftwareApplication schema (indicative INR pricing only; strictly NO AggregateRating or Review).
 */
export function buildSoftwareApplicationJsonLd() {
  const origin = getCanonicalSiteOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.brandName,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Android, iOS",
    url: origin,
    description: siteConfig.description,
    offers: [
      {
        "@type": "Offer",
        name: "Starter (Indicative Pre-Launch)",
        price: "999",
        priceCurrency: "INR",
      },
      {
        "@type": "Offer",
        name: "Growth (Indicative Pre-Launch)",
        price: "1799",
        priceCurrency: "INR",
      },
      {
        "@type": "Offer",
        name: "Multi-Branch Scale per branch, min 3 (Indicative Pre-Launch)",
        price: "1499",
        priceCurrency: "INR",
      },
    ],
  };
}

export function buildFaqPageJsonLd(items: readonly FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(
  trail: readonly { name: string; path: string }[],
) {
  const origin = getCanonicalSiteOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((entry, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: entry.name,
      item: `${origin}${entry.path === "/" ? "" : entry.path}`,
    })),
  };
}

export function buildWebApplicationJsonLd(params: {
  name: string;
  path: string;
  description: string;
}) {
  const origin = getCanonicalSiteOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: params.name,
    url: `${origin}${params.path}`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    inLanguage: "en-IN",
    description: params.description,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
  };
}

/** Safely serializes JSON-LD into a server-rendered script tag (escapes `<` to block script breakout). */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const serialized = JSON.stringify(data).replaceAll("<", "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialized }}
    />
  );
}
