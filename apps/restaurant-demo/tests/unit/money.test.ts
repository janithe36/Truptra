import { describe, expect, it } from "vitest";
import { calculateOrderTotals, formatInr } from "@/lib/money";

describe("restaurant-demo integer paise money math", () => {
  it("formats INR values cleanly", () => {
    expect(formatInr(32_000)).toBe("₹320");
    expect(formatInr(32_000, true)).toBe("₹320.00");
    expect(formatInr(12_600, true)).toBe("₹126.00");
    expect(formatInr(123_456_789, true)).toBe("₹12,34,567.89");
  });

  it("computes exact 5% GST (2.5% CGST + 2.5% SGST) with zero float drift", () => {
    const t = calculateOrderTotals(120_000);
    expect(t.cgstPaise).toBe(3_000);
    expect(t.sgstPaise).toBe(3_000);
    expect(t.totalTaxPaise).toBe(6_000);
    expect(t.grandTotalPaise).toBe(126_000);

    const p = calculateOrderTotals(35_000); // ₹350 party per-head
    expect(p.cgstPaise).toBe(875);
    expect(p.sgstPaise).toBe(875);
    expect(p.grandTotalPaise).toBe(36_750);
  });
});
