/**
 * Integer-only Indian currency (INR), GST, discount, split-bill, and WhatsApp rate math.
 *
 * ZERO floating-point arithmetic is used anywhere in this module:
 * - Standard currency amounts are stored in integer paise (₹1.00 = 100 paise).
 * - Sub-paise rates (e.g. Meta WhatsApp India rates) use integer 1/10,000-rupee units
 *   where 8,631 = ₹0.8631 and 1,150 = ₹0.1150, rounding ONCE half-up to integer paise
 *   after multiplying by message volume and adding GST.
 */

export const PAISE_PER_RUPEE = 100;
/** 1 unit = ₹0.0001 (four decimal places in INR), so 8_631 = ₹0.8631 exact. */
export const SUB_PAISE_PER_RUPEE = 10_000;
export const SUB_PAISE_PER_PAISA = 100;

export type GstMode = "standalone-5" | "hotel-18";
export type WhatsAppMessageCategory = "marketing" | "utility";

export interface BillLineItem {
  id: string;
  name: string;
  unitPricePaise: number;
  quantity: number;
}

export interface GstBreakdown {
  mode: GstMode;
  totalRatePercent: 5 | 18;
  cgstPaise: number;
  sgstPaise: number;
  totalTaxPaise: number;
}

export interface PosBillCalculation {
  grossSubtotalPaise: number;
  discountPercent: number;
  discountPaise: number;
  taxableSubtotalPaise: number;
  lineDiscountsPaise: number[];
  serviceChargeBps: number;
  serviceChargePaise: number;
  gst: GstBreakdown;
  preTipTotalPaise: number;
  tipPercent: number;
  tipPaise: number;
  grandTotalPaise: number;
}

export interface SaasPricingBreakdown {
  basePaise: number;
  gstRatePercent: number;
  gstPaise: number;
  totalInclusivePaise: number;
}

export interface WhatsAppCampaignCost {
  messageCount: number;
  category: WhatsAppMessageCategory;
  unitSubPaise: number;
  subtotalSubPaise: number;
  gstSubPaise: number;
  totalSubPaise: number;
  subtotalPaise: number;
  gstPaise: number;
  totalPaise: number;
}

function assertSafeInt(value: number, label: string): void {
  if (!Number.isSafeInteger(value)) {
    throw new RangeError(`${label} must be a safe integer, received ${String(value)}`);
  }
}

function assertNonNegativeInt(value: number, label: string): void {
  assertSafeInt(value, label);
  if (value < 0) {
    throw new RangeError(`${label} must be non-negative, received ${String(value)}`);
  }
}

/**
 * Exact integer division rounded half-up (ties away from zero).
 * Uses BigInt internally so intermediate multiplication never overflows safe integers.
 */
export function roundHalfUpDiv(numerator: number, denominator: number): number {
  assertSafeInt(numerator, "numerator");
  assertSafeInt(denominator, "denominator");
  if (denominator <= 0) {
    throw new RangeError(`denominator must be positive, received ${String(denominator)}`);
  }

  const n = BigInt(numerator);
  const d = BigInt(denominator);
  const sign = n < 0n ? -1n : 1n;
  const absN = n < 0n ? -n : n;
  const quotient = absN / d;
  const remainder = absN % d;
  const rounded = remainder * 2n >= d ? quotient + 1n : quotient;
  const result = Number(sign * rounded);

  assertSafeInt(result, "roundHalfUpDiv result");
  return result;
}

/** Converts whole integer rupees to integer paise. */
export function rupeesToPaise(wholeRupees: number): number {
  assertSafeInt(wholeRupees, "wholeRupees");
  return wholeRupees * PAISE_PER_RUPEE;
}

/** Formats an integer digit string using Indian numbering grouping (e.g. 12,34,567). */
function groupIndianDigits(digits: string): string {
  if (digits.length <= 3) return digits;
  const lastThree = digits.slice(-3);
  const rest = digits.slice(0, -3);
  const groupedRest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${groupedRest},${lastThree}`;
}

export interface FormatInrOptions {
  /** When false, omits ".00" if paise is an exact whole rupee. Defaults to true. */
  showDecimals?: boolean;
  /** Prepends "+" for positive values. Defaults to false. */
  showPlusSign?: boolean;
}

/**
 * Formats integer paise as an Indian Rupee string using pure integer math (zero floats).
 * Examples:
 * - formatInr(126000) => "₹1,260.00"
 * - formatInr(126000, { showDecimals: false }) => "₹1,260"
 * - formatInr(117882) => "₹1,178.82"
 * - formatInr(123456789) => "₹12,34,567.89"
 */
export function formatInr(paise: number, options: FormatInrOptions = {}): string {
  assertSafeInt(paise, "paise");
  const { showDecimals = true, showPlusSign = false } = options;
  const isNegative = paise < 0;
  const absPaise = isNegative ? -paise : paise;
  const wholeRupees = Math.floor(absPaise / PAISE_PER_RUPEE);
  const remPaise = absPaise % PAISE_PER_RUPEE;

  const groupedRupees = groupIndianDigits(String(wholeRupees));
  const prefix = isNegative ? "-₹" : showPlusSign && paise > 0 ? "+₹" : "₹";

  if (!showDecimals && remPaise === 0) {
    return `${prefix}${groupedRupees}`;
  }

  return `${prefix}${groupedRupees}.${String(remPaise).padStart(2, "0")}`;
}

/**
 * Distributes a total discount proportionally across line item totals using exact integer
 * largest-remainder allocation so sum(allocations) === totalDiscountPaise.
 */
export function allocateProportionalDiscount(
  lineTotalsPaise: readonly number[],
  totalDiscountPaise: number,
): number[] {
  assertNonNegativeInt(totalDiscountPaise, "totalDiscountPaise");
  if (lineTotalsPaise.length === 0) return [];

  let grossSum = 0;
  for (const line of lineTotalsPaise) {
    assertNonNegativeInt(line, "lineTotalPaise");
    grossSum += line;
  }

  if (totalDiscountPaise === 0 || grossSum === 0) {
    return lineTotalsPaise.map(() => 0);
  }
  if (totalDiscountPaise > grossSum) {
    throw new RangeError("totalDiscountPaise cannot exceed gross subtotal");
  }

  const baseShares: number[] = [];
  const remainders: { index: number; remainder: bigint }[] = [];
  let assignedSum = 0;

  const bigTotal = BigInt(totalDiscountPaise);
  const bigGross = BigInt(grossSum);

  for (let i = 0; i < lineTotalsPaise.length; i++) {
    const lineValue = lineTotalsPaise[i] ?? 0;
    const numerator = BigInt(lineValue) * bigTotal;
    const floorShare = Number(numerator / bigGross);
    const remainder = numerator % bigGross;
    baseShares.push(floorShare);
    remainders.push({ index: i, remainder });
    assignedSum += floorShare;
  }

  const leftover = totalDiscountPaise - assignedSum;
  remainders.sort((a, b) => {
    if (b.remainder > a.remainder) return 1;
    if (b.remainder < a.remainder) return -1;
    return a.index - b.index;
  });

  for (let i = 0; i < leftover; i++) {
    const target = remainders[i];
    if (target) {
      baseShares[target.index] = (baseShares[target.index] ?? 0) + 1;
    }
  }

  return baseShares;
}

/**
 * Calculates Indian restaurant GST split equally into CGST and SGST using integer math:
 * - standalone-5: 2.5% CGST + 2.5% SGST (25 / 1000 each)
 * - hotel-18:     9% CGST + 9% SGST (90 / 1000 each)
 */
export function calculateGstBreakdown(taxablePaise: number, mode: GstMode): GstBreakdown {
  assertNonNegativeInt(taxablePaise, "taxablePaise");
  const halfRatePerMille = mode === "standalone-5" ? 25 : 90;
  const cgstPaise = roundHalfUpDiv(taxablePaise * halfRatePerMille, 1000);
  const sgstPaise = roundHalfUpDiv(taxablePaise * halfRatePerMille, 1000);

  return {
    mode,
    totalRatePercent: mode === "standalone-5" ? 5 : 18,
    cgstPaise,
    sgstPaise,
    totalTaxPaise: cgstPaise + sgstPaise,
  };
}

export interface CalculatePosBillInput {
  items: readonly BillLineItem[];
  gstMode: GstMode;
  /** Whole percentage discount (0–100). */
  discountPercent?: number;
  /**
   * Optional voluntary service charge in basis points (100 bps = 1%).
   * Defaults strictly to 0 (OFF) per CCPA / Delhi High Court (March 2025) guidelines.
   */
  serviceChargeBps?: number;
  /**
   * Optional voluntary post-tax tip percentage computed on taxable food subtotal
   * (e.g. 10% on ₹1,200.00 subtotal adds ₹120.00 post-tax). Defaults to 0.
   */
  tipPercent?: number;
}

export function calculatePosBill(input: CalculatePosBillInput): PosBillCalculation {
  const {
    items,
    gstMode,
    discountPercent = 0,
    serviceChargeBps = 0,
    tipPercent = 0,
  } = input;

  assertNonNegativeInt(discountPercent, "discountPercent");
  assertNonNegativeInt(serviceChargeBps, "serviceChargeBps");
  assertNonNegativeInt(tipPercent, "tipPercent");
  if (discountPercent > 100) {
    throw new RangeError("discountPercent must be between 0 and 100");
  }
  if (serviceChargeBps > 2000) {
    throw new RangeError("serviceChargeBps must be between 0 and 2000 (20%)");
  }
  if (tipPercent > 50) {
    throw new RangeError("tipPercent must be between 0 and 50");
  }

  const lineTotalsPaise: number[] = [];
  let grossSubtotalPaise = 0;

  for (const item of items) {
    assertNonNegativeInt(item.unitPricePaise, `unitPricePaise for ${item.name}`);
    assertNonNegativeInt(item.quantity, `quantity for ${item.name}`);
    const lineTotal = item.unitPricePaise * item.quantity;
    assertSafeInt(lineTotal, `lineTotal for ${item.name}`);
    lineTotalsPaise.push(lineTotal);
    grossSubtotalPaise += lineTotal;
  }

  const discountPaise = roundHalfUpDiv(grossSubtotalPaise * discountPercent, 100);
  const lineDiscountsPaise = allocateProportionalDiscount(lineTotalsPaise, discountPaise);
  const taxableSubtotalPaise = grossSubtotalPaise - discountPaise;

  // Voluntary service charge (OFF by default) is added to taxable base when explicitly opted in.
  const serviceChargePaise =
    serviceChargeBps > 0 ? roundHalfUpDiv(taxableSubtotalPaise * serviceChargeBps, 10_000) : 0;

  const gstBasePaise = taxableSubtotalPaise + serviceChargePaise;
  const gst = calculateGstBreakdown(gstBasePaise, gstMode);
  const preTipTotalPaise = gstBasePaise + gst.totalTaxPaise;
  const tipPaise =
    tipPercent > 0 ? roundHalfUpDiv(taxableSubtotalPaise * tipPercent, 100) : 0;
  const grandTotalPaise = preTipTotalPaise + tipPaise;

  return {
    grossSubtotalPaise,
    discountPercent,
    discountPaise,
    taxableSubtotalPaise,
    lineDiscountsPaise,
    serviceChargeBps,
    serviceChargePaise,
    gst,
    preTipTotalPaise,
    tipPercent,
    tipPaise,
    grandTotalPaise,
  };
}

/**
 * Splits an integer paise bill evenly across `ways` guests with deterministic remainder
 * assignment (+1 paisa to the earliest shares) so sum(shares) === totalPaise.
 */
export function splitBillEqual(totalPaise: number, ways: number): number[] {
  assertNonNegativeInt(totalPaise, "totalPaise");
  assertSafeInt(ways, "ways");
  if (ways < 1) {
    throw new RangeError(`ways must be at least 1, received ${String(ways)}`);
  }

  const baseShare = Math.floor(totalPaise / ways);
  const remainder = totalPaise - baseShare * ways;

  return Array.from({ length: ways }, (_, index) =>
    index < remainder ? baseShare + 1 : baseShare,
  );
}

export interface MixedTenderEntry {
  method: "UPI" | "CASH" | "CARD";
  amountPaise: number;
}

export interface MixedTenderValidation {
  valid: boolean;
  totalTenderedPaise: number;
  differencePaise: number;
}

/** Validates that mixed tender entries sum exactly to the bill grand total in integer paise. */
export function validateMixedTender(
  totalDuePaise: number,
  tenders: readonly MixedTenderEntry[],
): MixedTenderValidation {
  assertNonNegativeInt(totalDuePaise, "totalDuePaise");
  let totalTenderedPaise = 0;
  for (const entry of tenders) {
    assertNonNegativeInt(entry.amountPaise, `${entry.method} amountPaise`);
    totalTenderedPaise += entry.amountPaise;
  }
  const differencePaise = totalTenderedPaise - totalDuePaise;
  return {
    valid: differencePaise === 0,
    totalTenderedPaise,
    differencePaise,
  };
}

/** Calculates SaaS subscription total with integer-paise GST (default 18% GST). */
export function calculateSaasPricingWithGst(
  basePaise: number,
  gstRatePercent: number = 18,
): SaasPricingBreakdown {
  assertNonNegativeInt(basePaise, "basePaise");
  assertNonNegativeInt(gstRatePercent, "gstRatePercent");
  const gstPaise = roundHalfUpDiv(basePaise * gstRatePercent, 100);

  return {
    basePaise,
    gstRatePercent,
    gstPaise,
    totalInclusivePaise: basePaise + gstPaise,
  };
}

/**
 * Calculates Meta WhatsApp Business Platform India campaign cost using integer 1/10,000-rupee
 * units (8_631 = ₹0.8631/marketing msg, 1_150 = ₹0.1150/utility msg) before multiplying by
 * volume and rounding ONCE half-up to integer paise at the end.
 *
 * Example: 100 marketing messages + 18% GST:
 * - subtotal = 100 * 8_631 = 863_100 (₹86.3100)
 * - gst      = roundHalfUpDiv(863_100 * 18, 100) = 155_358 (₹15.5358)
 * - total    = 1_018_458 (₹101.8458) -> rounded once = 10_185 paise (₹101.85 exact)
 */
export function calculateWhatsAppCampaignCost(
  messageCount: number,
  category: WhatsAppMessageCategory,
  gstRatePercent: number = 18,
): WhatsAppCampaignCost {
  assertNonNegativeInt(messageCount, "messageCount");
  assertNonNegativeInt(gstRatePercent, "gstRatePercent");

  const unitSubPaise = category === "marketing" ? 8_631 : 1_150;
  const subtotalSubPaise = messageCount * unitSubPaise;
  assertSafeInt(subtotalSubPaise, "subtotalSubPaise");

  const gstSubPaise = roundHalfUpDiv(subtotalSubPaise * gstRatePercent, 100);
  const totalSubPaise = subtotalSubPaise + gstSubPaise;
  assertSafeInt(totalSubPaise, "totalSubPaise");

  return {
    messageCount,
    category,
    unitSubPaise,
    subtotalSubPaise,
    gstSubPaise,
    totalSubPaise,
    subtotalPaise: roundHalfUpDiv(subtotalSubPaise, SUB_PAISE_PER_PAISA),
    gstPaise: roundHalfUpDiv(gstSubPaise, SUB_PAISE_PER_PAISA),
    totalPaise: roundHalfUpDiv(totalSubPaise, SUB_PAISE_PER_PAISA),
  };
}
