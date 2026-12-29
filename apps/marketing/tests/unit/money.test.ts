import { describe, expect, it } from "vitest";
import {
  allocateProportionalDiscount,
  calculateGstBreakdown,
  calculatePosBill,
  calculateSaasPricingWithGst,
  calculateWhatsAppCampaignCost,
  formatInr,
  roundHalfUpDiv,
  rupeesToPaise,
  splitBillEqual,
  validateMixedTender,
  type BillLineItem,
} from "@/lib/money";

const TABLE_05_ITEMS: BillLineItem[] = [
  { id: "paneer-makhani", name: "Paneer Makhani", unitPricePaise: rupeesToPaise(320), quantity: 1 },
  { id: "dal-makhani", name: "Dal Makhani", unitPricePaise: rupeesToPaise(280), quantity: 1 },
  { id: "garlic-naan", name: "Garlic Naan", unitPricePaise: rupeesToPaise(70), quantity: 4 },
  { id: "mango-lassi", name: "Mango Lassi", unitPricePaise: rupeesToPaise(120), quantity: 2 },
  { id: "gulab-jamun", name: "Gulab Jamun", unitPricePaise: rupeesToPaise(80), quantity: 1 },
];

describe("money.ts integer paise engine", () => {
  it("formats Indian Rupee strings with en-IN grouping and zero float error", () => {
    expect(formatInr(0)).toBe("₹0.00");
    expect(formatInr(126_000)).toBe("₹1,260.00");
    expect(formatInr(126_000, { showDecimals: false })).toBe("₹1,260");
    expect(formatInr(117_882)).toBe("₹1,178.82");
    expect(formatInr(12_345_678_9)).toBe("₹12,34,567.89");
    expect(formatInr(-50_025)).toBe("-₹500.25");
    expect(formatInr(12_000, { showPlusSign: true, showDecimals: false })).toBe("+₹120");
  });

  it("rounds integer division half-up away from zero", () => {
    expect(roundHalfUpDiv(1, 2)).toBe(1);
    expect(roundHalfUpDiv(3, 2)).toBe(2);
    expect(roundHalfUpDiv(1_018_458, 100)).toBe(10_185);
    expect(roundHalfUpDiv(-3, 2)).toBe(-2);
    expect(() => roundHalfUpDiv(10, 0)).toThrow(RangeError);
  });

  it("calculates Zaika Spice Kitchen Table 05 standalone 5% GST bill exactly", () => {
    const bill = calculatePosBill({ items: TABLE_05_ITEMS, gstMode: "standalone-5" });
    expect(bill.grossSubtotalPaise).toBe(120_000); // ₹1,200.00
    expect(bill.discountPaise).toBe(0);
    expect(bill.serviceChargeBps).toBe(0); // Service charge strictly OFF by default
    expect(bill.serviceChargePaise).toBe(0);
    expect(bill.gst.cgstPaise).toBe(3_000); // 2.5% = ₹30.00
    expect(bill.gst.sgstPaise).toBe(3_000); // 2.5% = ₹30.00
    expect(bill.gst.totalTaxPaise).toBe(6_000);
    expect(bill.grandTotalPaise).toBe(126_000); // ₹1,260.00
  });

  it("calculates Table 05 hotel specified premises 18% GST bill exactly", () => {
    const bill = calculatePosBill({ items: TABLE_05_ITEMS, gstMode: "hotel-18" });
    expect(bill.gst.cgstPaise).toBe(10_800); // 9% = ₹108.00
    expect(bill.gst.sgstPaise).toBe(10_800); // 9% = ₹108.00
    expect(bill.grandTotalPaise).toBe(141_600); // ₹1,416.00
  });

  it("applies optional post-tax 10% tip matching File 06 split math (₹690 each)", () => {
    const bill = calculatePosBill({
      items: TABLE_05_ITEMS,
      gstMode: "standalone-5",
      tipPercent: 10,
    });
    expect(bill.preTipTotalPaise).toBe(126_000);
    expect(bill.tipPaise).toBe(12_000); // 10% of ₹1,200 subtotal
    expect(bill.grandTotalPaise).toBe(138_000); // ₹1,380.00
    expect(splitBillEqual(bill.grandTotalPaise, 2)).toEqual([69_000, 69_000]);
  });

  it("distributes discounts proportionally with zero rounding leakage", () => {
    const bill = calculatePosBill({
      items: TABLE_05_ITEMS,
      gstMode: "standalone-5",
      discountPercent: 10,
    });
    expect(bill.discountPaise).toBe(12_000);
    expect(bill.taxableSubtotalPaise).toBe(108_000);
    expect(bill.lineDiscountsPaise.reduce((a, b) => a + b, 0)).toBe(12_000);
    expect(bill.gst.cgstPaise).toBe(2_700);
    expect(bill.gst.sgstPaise).toBe(2_700);
    expect(bill.grandTotalPaise).toBe(113_400);

    // Odd-paise largest remainder test: ₹10.00 discount across 3 equal items
    const shares = allocateProportionalDiscount([10_000, 10_000, 10_000], 1_000);
    expect(shares).toEqual([334, 333, 333]);
    expect(shares.reduce((a, b) => a + b, 0)).toBe(1_000);
  });

  it("splits bills deterministically so sum(shares) always equals total", () => {
    expect(splitBillEqual(126_000, 2)).toEqual([63_000, 63_000]);
    expect(splitBillEqual(126_000, 3)).toEqual([42_000, 42_000, 42_000]);

    const oddThree = splitBillEqual(100_000, 3);
    expect(oddThree).toEqual([33_334, 33_333, 33_333]);
    expect(oddThree.reduce((a, b) => a + b, 0)).toBe(100_000);
  });

  it("validates mixed UPI + Cash tender sums exactly", () => {
    expect(
      validateMixedTender(126_000, [
        { method: "UPI", amountPaise: 63_000 },
        { method: "CASH", amountPaise: 63_000 },
      ]),
    ).toEqual({ valid: true, totalTenderedPaise: 126_000, differencePaise: 0 });

    expect(
      validateMixedTender(126_000, [
        { method: "UPI", amountPaise: 60_000 },
        { method: "CASH", amountPaise: 65_000 },
      ]).valid,
    ).toBe(false);
  });

  it("calculates GST breakdowns cleanly for odd taxable paise", () => {
    const gst5 = calculateGstBreakdown(1_001, "standalone-5");
    expect(gst5.cgstPaise).toBe(25);
    expect(gst5.sgstPaise).toBe(25);
    expect(gst5.totalTaxPaise).toBe(50);
  });

  it("computes Starter and Growth SaaS monthly/annual + 18% GST matching File 09 verbatim", () => {
    const starterMo = calculateSaasPricingWithGst(99_900, 18);
    expect(formatInr(starterMo.totalInclusivePaise)).toBe("₹1,178.82");

    const starterYr = calculateSaasPricingWithGst(999_000, 18);
    expect(formatInr(starterYr.totalInclusivePaise)).toBe("₹11,788.20");

    const growthMo = calculateSaasPricingWithGst(179_900, 18);
    expect(formatInr(growthMo.totalInclusivePaise)).toBe("₹2,122.82");

    const growthYr = calculateSaasPricingWithGst(1_799_000, 18);
    expect(formatInr(growthYr.totalInclusivePaise)).toBe("₹21,228.20");

    const scaleMo = calculateSaasPricingWithGst(149_900, 18);
    expect(formatInr(scaleMo.totalInclusivePaise)).toBe("₹1,768.82");
  });

  it("computes Meta WhatsApp India rates in integer sub-paise (8631 = ₹0.8631) rounding once", () => {
    const mkt100 = calculateWhatsAppCampaignCost(100, "marketing", 18);
    expect(mkt100.unitSubPaise).toBe(8_631);
    expect(mkt100.subtotalSubPaise).toBe(863_100);
    expect(mkt100.gstSubPaise).toBe(155_358);
    expect(mkt100.totalSubPaise).toBe(1_018_458);
    expect(mkt100.totalPaise).toBe(10_185);
    expect(formatInr(mkt100.totalPaise)).toBe("₹101.85");

    const util100 = calculateWhatsAppCampaignCost(100, "utility", 18);
    expect(util100.unitSubPaise).toBe(1_150);
    expect(util100.subtotalPaise).toBe(1_150);
    expect(util100.gstPaise).toBe(207);
    expect(util100.totalPaise).toBe(1_357);
    expect(formatInr(util100.totalPaise)).toBe("₹13.57");
  });

  it("rejects non-integer floating-point inputs", () => {
    expect(() => formatInr(99.5)).toThrow(RangeError);
    expect(() => rupeesToPaise(10.5)).toThrow(RangeError);
    expect(() => calculateWhatsAppCampaignCost(10.5, "marketing")).toThrow(RangeError);
  });
});
