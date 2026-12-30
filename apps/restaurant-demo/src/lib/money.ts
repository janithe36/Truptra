/**
 * Integer-paise INR and 5% restaurant GST math (₹1.00 = 100 paise, zero floats).
 */
export const PAISE_PER_RUPEE = 100;

function assertSafeInt(value: number, label: string): void {
  if (!Number.isSafeInteger(value)) {
    throw new RangeError(`${label} must be a safe integer, received ${String(value)}`);
  }
}

export function roundHalfUpDiv(numerator: number, denominator: number): number {
  assertSafeInt(numerator, "numerator");
  assertSafeInt(denominator, "denominator");
  if (denominator <= 0) throw new RangeError("denominator must be positive");
  const n = BigInt(numerator);
  const d = BigInt(denominator);
  const sign = n < 0n ? -1n : 1n;
  const absN = n < 0n ? -n : n;
  const q = absN / d;
  const r = absN % d;
  return Number(sign * (r * 2n >= d ? q + 1n : q));
}

function groupIndianDigits(digits: string): string {
  if (digits.length <= 3) return digits;
  const lastThree = digits.slice(-3);
  const rest = digits.slice(0, -3);
  return `${rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",")},${lastThree}`;
}

export function formatInr(paise: number, showDecimals = false): string {
  assertSafeInt(paise, "paise");
  const neg = paise < 0;
  const abs = neg ? -paise : paise;
  const rupees = Math.floor(abs / PAISE_PER_RUPEE);
  const rem = abs % PAISE_PER_RUPEE;
  const prefix = neg ? "-₹" : "₹";
  if (!showDecimals && rem === 0) return `${prefix}${groupIndianDigits(String(rupees))}`;
  return `${prefix}${groupIndianDigits(String(rupees))}.${String(rem).padStart(2, "0")}`;
}

export interface OrderTaxBreakdown {
  subtotalPaise: number;
  cgstPaise: number; // 2.5%
  sgstPaise: number; // 2.5%
  totalTaxPaise: number;
  grandTotalPaise: number;
}

export function calculateOrderTotals(subtotalPaise: number): OrderTaxBreakdown {
  assertSafeInt(subtotalPaise, "subtotalPaise");
  if (subtotalPaise < 0) throw new RangeError("subtotalPaise must be non-negative");
  const cgstPaise = roundHalfUpDiv(subtotalPaise * 25, 1000);
  const sgstPaise = roundHalfUpDiv(subtotalPaise * 25, 1000);
  const totalTaxPaise = cgstPaise + sgstPaise;
  return {
    subtotalPaise,
    cgstPaise,
    sgstPaise,
    totalTaxPaise,
    grandTotalPaise: subtotalPaise + totalTaxPaise,
  };
}
