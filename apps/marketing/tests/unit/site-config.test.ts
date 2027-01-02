import { describe, expect, it } from "vitest";
import { buildWhatsAppUrl, isConfiguredValue, siteConfig } from "@/config/site";
import { PRIMARY_NAV_ITEMS } from "@/config/navigation";

describe("site.ts brand & placeholder hygiene", () => {
  it("uses Ziyavo cleanly without a ® symbol, legacy codename, or raw bracket tokens", () => {
    expect(siteConfig.brandName).toBe("Ziyavo");
    expect(siteConfig.brandName).not.toContain("®");
    expect(siteConfig.footerNotice).not.toContain("®");
    expect(siteConfig.footerNotice.toUpperCase()).not.toContain("TABLEOS");
    expect(siteConfig.footerNotice.toUpperCase()).not.toContain("TRUPTRA");
    expect(siteConfig.footerNotice).not.toMatch(/\[[A-Z_]+\]/);
    expect(siteConfig.placeholders.pilotCity).toBe("Pune");
    expect(siteConfig.placeholders.pilotCohortLimit).toBe("First 10 Founding Dine-In Outlets in Pune");
  });

  it("treats bracketed placeholders as unconfigured and avoids broken wa.me links", () => {
    expect(isConfiguredValue("[WHATSAPP_E164]")).toBe(false);
    expect(isConfiguredValue("")).toBe(false);
    expect(isConfiguredValue(undefined)).toBe(false);
    expect(isConfiguredValue("+919876543210")).toBe(true);
    expect(buildWhatsAppUrl()).toBeNull();
  });

  it("limits desktop center navigation to 5 high-intent items without a dead Sign In link", () => {
    expect(PRIMARY_NAV_ITEMS).toHaveLength(5);
    const labels = PRIMARY_NAV_ITEMS.map((item) => item.label.toLowerCase());
    expect(labels).not.toContain("sign in");
    expect(labels).not.toContain("login");
  });
});
