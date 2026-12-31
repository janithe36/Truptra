import { describe, expect, it } from "vitest";

function relativeLuminance(hex: string): number {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;

  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

describe("File 07 WCAG 2.1/2.2 AA contrast verification", () => {
  const pairs: Array<{ label: string; fg: string; bg: string; min: number }> = [
    // Light mode core tokens
    { label: "Light Primary text on Canvas", fg: "#171717", bg: "#FAF9F7", min: 4.5 },
    { label: "Light Primary text on Surface", fg: "#171717", bg: "#FFFFFF", min: 4.5 },
    { label: "Light Secondary text on Canvas", fg: "#525252", bg: "#FAF9F7", min: 4.5 },
    { label: "Light Muted text on Canvas", fg: "#6B6B6B", bg: "#FAF9F7", min: 4.5 },
    { label: "Light Muted text on Subtle", fg: "#6B6B6B", bg: "#F3F1ED", min: 4.5 },
    { label: "White text on Brand Primary CTA", fg: "#FFFFFF", bg: "#C94A16", min: 4.5 },
    { label: "White text on Brand Hover CTA", fg: "#FFFFFF", bg: "#A93B0E", min: 4.5 },
    { label: "White text on Deep Sunburst Orange (#C2410C)", fg: "#FFFFFF", bg: "#C2410C", min: 4.5 },
    { label: "Warm Cream highlight on Deep Sunburst Orange (#C2410C)", fg: "#FEF9C3", bg: "#C2410C", min: 4.5 },
    { label: "Brand Hover text on Canvas (#FAF9F7)", fg: "#A93B0E", bg: "#FAF9F7", min: 4.5 },
    { label: "Brand Hover text on Subtle (#F3F1ED)", fg: "#A93B0E", bg: "#F3F1ED", min: 4.5 },
    { label: "Deep Rust eyebrow on Cream (#EFE4CC)", fg: "#9A3412", bg: "#EFE4CC", min: 4.5 },
    { label: "Brand Hover text on Brand Soft tint", fg: "#A93B0E", bg: "#FFF3ED", min: 4.5 },
    { label: "White text on WhatsApp green button", fg: "#FFFFFF", bg: "#15803D", min: 4.5 },

    // Light status badge tokens (actual UI Badge colors)
    { label: "Available badge text", fg: "#14532D", bg: "#DCFCE7", min: 4.5 },
    { label: "MVP Dev badge text", fg: "#1E3A8A", bg: "#DBEAFE", min: 4.5 },
    { label: "Planned badge text", fg: "#78350F", bg: "#FEF3C7", min: 4.5 },
    { label: "Danger badge text", fg: "#7F1D1D", bg: "#FEE2E2", min: 4.5 },
    { label: "Roadmap badge text", fg: "#3F3F46", bg: "#F3F1ED", min: 4.5 },

    // Dark / KDS mode core tokens
    { label: "Dark Primary text on KDS Canvas", fg: "#F5F5F7", bg: "#0C0D10", min: 4.5 },
    { label: "Dark Secondary text on KDS Canvas", fg: "#A1A6B3", bg: "#0C0D10", min: 4.5 },
    { label: "Dark Secondary text on KDS Surface", fg: "#A1A6B3", bg: "#16181D", min: 4.5 },
    { label: "Dark Muted text on KDS Canvas", fg: "#7D8391", bg: "#0C0D10", min: 4.5 },
    { label: "Dark Brand active tab text", fg: "#0C0D10", bg: "#E8632B", min: 4.5 },
    { label: "Dark Success badge text", fg: "#86EFAC", bg: "#142E1E", min: 4.5 },
    { label: "Dark Warning badge text", fg: "#FCD34D", bg: "#2E220D", min: 4.5 },
    { label: "Dark Danger badge text", fg: "#FCA5A5", bg: "#311517", min: 4.5 },
    { label: "Dark Info badge text", fg: "#93C5FD", bg: "#142038", min: 4.5 },
  ];

  for (const pair of pairs) {
    it(`${pair.label} (${pair.fg} on ${pair.bg}) >= ${pair.min}:1`, () => {
      const ratio = contrastRatio(pair.fg, pair.bg);
      expect(ratio, `Measured ${ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(pair.min);
    });
  }
});
