"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Calculator, Info, Layers } from "lucide-react";
import {
  calculatePosBill,
  calculateSaasPricingWithGst,
  calculateWhatsAppCampaignCost,
  formatInr,
  rupeesToPaise,
  splitBillEqual,
  type GstMode,
  type WhatsAppMessageCategory,
} from "@/lib/money";
import { cn } from "@/lib/utils";

type CalcTab = "bill-gst" | "pos-cost";

const SPLIT_WAYS = [1, 2, 3, 4] as const;

export function GstCalculatorClient() {
  const [tab, setTab] = React.useState<CalcTab>("bill-gst");

  // Tab A: Indian Restaurant Bill GST Calculator
  const [subtotalInput, setSubtotalInput] = React.useState("1200");
  const [discountPct, setDiscountPct] = React.useState(0);
  const [gstMode, setGstMode] = React.useState<GstMode>("standalone-5");
  const [tipPct, setTipPct] = React.useState(0);
  const [serviceChargeEnabled, setServiceChargeEnabled] = React.useState(false); // Strictly OFF by default
  const [serviceChargePct, setServiceChargePct] = React.useState(5);
  const [splitWays, setSplitWays] = React.useState<(typeof SPLIT_WAYS)[number]>(2);

  // Tab B: True Annual POS Software Cost Estimator
  const [baseAnnualInput, setBaseAnnualInput] = React.useState("10000");
  const [bundleKds, setBundleKds] = React.useState(true);
  const [bundleQr, setBundleQr] = React.useState(true);
  const [bundleCaptain, setBundleCaptain] = React.useState(true);
  const [bundleLoyalty, setBundleLoyalty] = React.useState(false);
  const [ziyavoTier, setZiyavoTier] = React.useState<"starter" | "growth">("starter");
  const [waMsgsPerMonth, setWaMsgsPerMonth] = React.useState(200);
  const [waCat, setWaCat] = React.useState<WhatsAppMessageCategory>("marketing");

  // Exact integer math for Tab A
  const parsedWholeRupees = Math.max(
    0,
    Math.min(1_000_000, Number.parseInt(subtotalInput.replace(/\D/g, ""), 10) || 0),
  );
  const bill = calculatePosBill({
    items: [
      {
        id: "food-subtotal",
        name: "Food & Beverage Subtotal",
        unitPricePaise: rupeesToPaise(parsedWholeRupees),
        quantity: 1,
      },
    ],
    gstMode,
    discountPercent: discountPct,
    serviceChargeBps: serviceChargeEnabled ? serviceChargePct * 100 : 0,
    tipPercent: tipPct,
  });
  const shares = splitBillEqual(bill.grandTotalPaise, splitWays);

  // Exact integer math for Tab B (indicative competitor add-on assumptions clearly labeled)
  const baseAnnualRupees = Math.max(
    0,
    Math.min(500_000, Number.parseInt(baseAnnualInput.replace(/\D/g, ""), 10) || 0),
  );
  const addonRupees =
    (bundleKds ? 3000 : 0) +
    (bundleQr ? 3000 : 0) +
    (bundleCaptain ? 2500 : 0) +
    (bundleLoyalty ? 3500 : 0);
  const bundleExGstPaise = rupeesToPaise(baseAnnualRupees + addonRupees);
  const bundleWithGst = calculateSaasPricingWithGst(bundleExGstPaise, 18);

  const ziyavoAnnualExGstPaise = ziyavoTier === "starter" ? 999_000 : 1_799_000;
  const ziyavoWithGst = calculateSaasPricingWithGst(ziyavoAnnualExGstPaise, 18);

  const waAnnual = calculateWhatsAppCampaignCost(waMsgsPerMonth * 12, waCat, 18);
  const annualDiffPaise = bundleWithGst.totalInclusivePaise - ziyavoWithGst.totalInclusivePaise;

  return (
    <div className="space-y-8">
      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Choose calculator mode"
        className="mx-auto grid max-w-[680px] grid-cols-1 gap-2 rounded-[14px] border-2 border-[#171717] bg-[#F3F1ED] p-1.5 sm:grid-cols-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "bill-gst"}
          onClick={() => setTab("bill-gst")}
          className={cn(
            "flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] px-4 text-[14px] font-bold transition-colors cursor-pointer",
            tab === "bill-gst"
              ? "bg-[#171717] text-white"
              : "text-[#525252] hover:bg-white hover:text-[#171717]",
          )}
        >
          <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Restaurant Bill GST Split</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "pos-cost"}
          onClick={() => setTab("pos-cost")}
          className={cn(
            "flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] px-4 text-[14px] font-bold transition-colors cursor-pointer",
            tab === "pos-cost"
              ? "bg-[#171717] text-white"
              : "text-[#525252] hover:bg-white hover:text-[#171717]",
          )}
        >
          <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>True Annual POS Cost (+18% GST)</span>
        </button>
      </div>

      {tab === "bill-gst" ? (
        <div
          role="tabpanel"
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {/* Inputs */}
          <div className="rounded-[16px] border-2 border-[#171717] bg-white p-6 space-y-5 lg:col-span-7 retro-shadow">
            <h2 className="font-heading text-[20px] font-bold text-[#171717]">
              Bill Inputs (Integer-Paise Exact Math)
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="calc-subtotal" className="text-[13px] font-semibold text-[#171717]">
                  Food Subtotal (₹)
                </label>
                <input
                  id="calc-subtotal"
                  inputMode="numeric"
                  value={subtotalInput}
                  onChange={(e) => setSubtotalInput(e.target.value.replace(/\D/g, "").slice(0, 7))}
                  className="min-h-[44px] w-full rounded-[8px] border border-[#C7C2B8] bg-[#FAF9F7] px-3.5 font-mono text-[15px] text-[#171717] tabular-nums"
                  placeholder="1200"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="calc-discount" className="text-[13px] font-semibold text-[#171717]">
                  Pre-Tax Discount ({discountPct}%)
                </label>
                <select
                  id="calc-discount"
                  value={discountPct}
                  onChange={(e) => setDiscountPct(Number(e.target.value))}
                  className="min-h-[44px] w-full rounded-[8px] border border-[#C7C2B8] bg-white px-3 text-[14px] text-[#171717]"
                >
                  {[0, 5, 10, 15, 20, 25].map((pct) => (
                    <option key={pct} value={pct}>
                      {pct === 0 ? "No Discount (0%)" : `${pct}% off before tax`}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <fieldset className="space-y-2">
              <legend className="text-[13px] font-semibold text-[#171717]">
                Restaurant GST Slab
              </legend>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  aria-pressed={gstMode === "standalone-5"}
                  onClick={() => setGstMode("standalone-5")}
                  className={cn(
                    "min-h-[56px] rounded-[10px] border-2 px-4 py-2 text-left cursor-pointer transition-colors",
                    gstMode === "standalone-5"
                      ? "border-[#171717] bg-[#FFF3ED] text-[#171717]"
                      : "border-[#E5E2DC] bg-[#FAF9F7] text-[#525252]",
                  )}
                >
                  <p className="text-[13px] font-bold">Standalone Restaurant — 5% GST</p>
                  <p className="text-[11px] text-[#525252]">2.5% CGST + 2.5% SGST · No ITC</p>
                </button>
                <button
                  type="button"
                  aria-pressed={gstMode === "hotel-18"}
                  onClick={() => setGstMode("hotel-18")}
                  className={cn(
                    "min-h-[56px] rounded-[10px] border-2 px-4 py-2 text-left cursor-pointer transition-colors",
                    gstMode === "hotel-18"
                      ? "border-[#171717] bg-[#FFF3ED] text-[#171717]"
                      : "border-[#E5E2DC] bg-[#FAF9F7] text-[#525252]",
                  )}
                >
                  <p className="text-[13px] font-bold">Hotel Specified Premises — 18% GST</p>
                  <p className="text-[11px] text-[#525252]">&gt;₹7,500 tariff · 9% + 9% · With ITC</p>
                </button>
              </div>
            </fieldset>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="calc-tip" className="text-[13px] font-semibold text-[#171717]">
                  Optional Post-Tax Tip (Not Taxed)
                </label>
                <select
                  id="calc-tip"
                  value={tipPct}
                  onChange={(e) => setTipPct(Number(e.target.value))}
                  className="min-h-[44px] w-full rounded-[8px] border border-[#C7C2B8] bg-white px-3 text-[14px] text-[#171717]"
                >
                  {[0, 5, 10, 15].map((pct) => (
                    <option key={pct} value={pct}>
                      {pct === 0 ? "No Tip (0%)" : `${pct}% post-tax tip`}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <p className="text-[13px] font-semibold text-[#171717]">Equal Split Ways</p>
                <div className="grid grid-cols-4 gap-2">
                  {SPLIT_WAYS.map((w) => (
                    <button
                      key={w}
                      type="button"
                      aria-pressed={splitWays === w}
                      onClick={() => setSplitWays(w)}
                      className={cn(
                        "min-h-[44px] rounded-[8px] border font-mono text-[13px] font-bold cursor-pointer tabular-nums",
                        splitWays === w
                          ? "border-[#171717] bg-[#171717] text-white"
                          : "border-[#C7C2B8] bg-white text-[#525252]",
                      )}
                    >
                      {w}×
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Voluntary Service Charge — hard-defaulted OFF */}
            <div className="rounded-[12px] border border-[#B45309]/30 bg-[#FEF3C7]/55 p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="inline-flex cursor-pointer items-center gap-2.5 text-[13px] font-bold text-[#78350F]">
                  <input
                    type="checkbox"
                    checked={serviceChargeEnabled}
                    onChange={(e) => setServiceChargeEnabled(e.target.checked)}
                    className="h-4 w-4 accent-[#C2410C]"
                  />
                  <span>Include Voluntary Service Charge (OFF by default)</span>
                </label>
                {serviceChargeEnabled ? (
                  <select
                    aria-label="Service charge percent"
                    value={serviceChargePct}
                    onChange={(e) => setServiceChargePct(Number(e.target.value))}
                    className="min-h-[34px] rounded-[6px] border border-[#B45309]/40 bg-white px-2 text-[12px] font-semibold text-[#171717]"
                  >
                    <option value={5}>5%</option>
                    <option value={10}>10%</option>
                  </select>
                ) : null}
              </div>
              <p className="flex items-start gap-2 text-[12px] leading-[17px] text-[#78350F]">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  Mandatory default service charges on restaurant bills are disallowed under CCPA guidelines (upheld by Delhi High Court, March 2025). Always keep service charge optional and OFF by default.
                </span>
              </p>
            </div>
          </div>

          {/* Exact Receipt Summary */}
          <div className="rounded-[16px] border-2 border-[#171717] bg-[#FFFBF2] p-6 space-y-5 lg:col-span-5 retro-shadow h-fit">
            <div className="space-y-1">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#A93B0E]">
                Exact Tax Breakdown
              </p>
              <h2 className="font-heading text-[20px] font-bold text-[#171717]">
                {gstMode === "standalone-5" ? "5% Standalone Invoice" : "18% Hotel Invoice"}
              </h2>
            </div>

            <dl className="space-y-2 text-[14px] tabular-nums">
              <div className="flex justify-between text-[#525252]">
                <dt>Food Subtotal</dt>
                <dd className="font-mono text-[#171717]">{formatInr(bill.grossSubtotalPaise)}</dd>
              </div>
              {bill.discountPaise > 0 ? (
                <div className="flex justify-between text-[#15803D]">
                  <dt>Discount ({discountPct}% pre-tax)</dt>
                  <dd className="font-mono">-{formatInr(bill.discountPaise)}</dd>
                </div>
              ) : null}
              <div className="flex justify-between text-[#525252]">
                <dt>Taxable Value</dt>
                <dd className="font-mono text-[#171717]">{formatInr(bill.taxableSubtotalPaise)}</dd>
              </div>
              {bill.serviceChargePaise > 0 ? (
                <div className="flex justify-between text-[#78350F]">
                  <dt>Voluntary Service Charge ({serviceChargePct}%)</dt>
                  <dd className="font-mono">{formatInr(bill.serviceChargePaise)}</dd>
                </div>
              ) : null}
              <div className="flex justify-between text-[#525252]">
                <dt>CGST ({bill.gst.totalRatePercent / 2}%)</dt>
                <dd className="font-mono text-[#171717]">{formatInr(bill.gst.cgstPaise)}</dd>
              </div>
              <div className="flex justify-between text-[#525252]">
                <dt>SGST ({bill.gst.totalRatePercent / 2}%)</dt>
                <dd className="font-mono text-[#171717]">{formatInr(bill.gst.sgstPaise)}</dd>
              </div>
              {bill.tipPaise > 0 ? (
                <div className="flex justify-between text-[#525252]">
                  <dt>Optional Post-Tax Tip ({tipPct}%)</dt>
                  <dd className="font-mono text-[#171717]">{formatInr(bill.tipPaise)}</dd>
                </div>
              ) : null}
              <div className="flex justify-between border-t-2 border-[#171717] pt-3 text-[18px] font-black text-[#171717]">
                <dt>Grand Total</dt>
                <dd className="font-mono text-[#A93B0E]">{formatInr(bill.grandTotalPaise)}</dd>
              </div>
            </dl>

            <div className="rounded-[12px] border border-[#E5E2DC] bg-white p-4 space-y-2">
              <p className="font-mono text-[11px] font-semibold uppercase text-[#525252]">
                Equal {splitWays}-Way Split (Exact Paisa)
              </p>
              <div className="flex flex-wrap gap-2 tabular-nums">
                {shares.map((share, idx) => (
                  <span
                    key={idx}
                    className="rounded-[8px] border border-[#15803D]/30 bg-[#DCFCE7] px-3 py-1.5 font-mono text-[13px] font-bold text-[#14532D]"
                  >
                    G{idx + 1}: {formatInr(share)}
                  </span>
                ))}
              </div>
              {splitWays > 1 && bill.grandTotalPaise % splitWays !== 0 ? (
                <p className="text-[11px] text-[#525252]">
                  Deterministic largest-remainder rule adds ₹0.01 to early share(s) so totals match {formatInr(bill.grandTotalPaise)} exact.
                </p>
              ) : null}
            </div>
          </div>
        </div>
      ) : (
        <div role="tabpanel" className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Inputs */}
          <div className="rounded-[16px] border-2 border-[#171717] bg-white p-6 space-y-5 lg:col-span-7 retro-shadow">
            <h2 className="font-heading text-[20px] font-bold text-[#171717]">
              Compare Base POS + Add-On Bundles vs. Ziyavo
            </h2>
            <p className="text-[13px] leading-[19px] text-[#525252]">
              Illustrative add-on module figures let you model your own vendor quote. All SaaS invoices in India carry 18% GST — non-creditable for 5%-GST standalone restaurants.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="pos-base" className="text-[13px] font-semibold text-[#171717]">
                  Typical Base POS Quote / Yr (ex-GST ₹)
                </label>
                <input
                  id="pos-base"
                  inputMode="numeric"
                  value={baseAnnualInput}
                  onChange={(e) => setBaseAnnualInput(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  className="min-h-[44px] w-full rounded-[8px] border border-[#C7C2B8] bg-[#FAF9F7] px-3.5 font-mono text-[15px] text-[#171717] tabular-nums"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="ziyavo-tier" className="text-[13px] font-semibold text-[#171717]">
                  Compare Against Ziyavo Tier
                </label>
                <select
                  id="ziyavo-tier"
                  value={ziyavoTier}
                  onChange={(e) =>
                    setZiyavoTier(e.target.value === "growth" ? "growth" : "starter")
                  }
                  className="min-h-[44px] w-full rounded-[8px] border border-[#C7C2B8] bg-white px-3 text-[14px] text-[#171717]"
                >
                  <option value="starter">Starter Dine-In (₹9,990/yr* ex-GST)</option>
                  <option value="growth">Growth Dine-In (₹17,990/yr* ex-GST)</option>
                </select>
              </div>
            </div>

            <fieldset className="space-y-2">
              <legend className="text-[13px] font-semibold text-[#171717]">
                Typical Paid Add-On Modules (Annual ex-GST Estimates)
              </legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-[13px]">
                {[
                  { label: "Kitchen Display (KDS)", cost: "+₹3,000/yr", val: bundleKds, set: setBundleKds },
                  { label: "QR Menu & Ordering", cost: "+₹3,000/yr", val: bundleQr, set: setBundleQr },
                  { label: "Captain / Waiter App", cost: "+₹2,500/yr", val: bundleCaptain, set: setBundleCaptain },
                  { label: "CRM & Loyalty Module", cost: "+₹3,500/yr", val: bundleLoyalty, set: setBundleLoyalty },
                ].map((opt) => (
                  <label
                    key={opt.label}
                    className={cn(
                      "flex min-h-[44px] cursor-pointer items-center justify-between gap-2 rounded-[10px] border px-3 py-2",
                      opt.val ? "border-[#171717] bg-[#FFF3ED]" : "border-[#E5E2DC] bg-[#FAF9F7]",
                    )}
                  >
                    <span className="inline-flex items-center gap-2 font-medium text-[#171717]">
                      <input
                        type="checkbox"
                        checked={opt.val}
                        onChange={(e) => opt.set(e.target.checked)}
                        className="h-4 w-4 accent-[#C2410C]"
                      />
                      <span>{opt.label}</span>
                    </span>
                    <span className="font-mono text-[12px] text-[#525252] tabular-nums">{opt.cost}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="border-t border-[#E5E2DC] pt-4 space-y-3">
              <p className="text-[13px] font-semibold text-[#171717]">
                Optional Meta WhatsApp India Pass-Through (Planned · Phase 3)
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <select
                  aria-label="WhatsApp category"
                  value={waCat}
                  onChange={(e) =>
                    setWaCat(e.target.value === "utility" ? "utility" : "marketing")
                  }
                  className="min-h-[44px] rounded-[8px] border border-[#C7C2B8] bg-white px-3 text-[13px]"
                >
                  <option value="marketing">Marketing (₹0.8631/msg ex-GST)</option>
                  <option value="utility">Utility (₹0.1150/msg ex-GST)</option>
                </select>
                <select
                  aria-label="Monthly WhatsApp volume"
                  value={waMsgsPerMonth}
                  onChange={(e) => setWaMsgsPerMonth(Number(e.target.value))}
                  className="min-h-[44px] rounded-[8px] border border-[#C7C2B8] bg-white px-3 font-mono text-[13px]"
                >
                  <option value={0}>0 msgs / month</option>
                  <option value={100}>100 msgs / month</option>
                  <option value={200}>200 msgs / month</option>
                  <option value={500}>500 msgs / month</option>
                  <option value={1000}>1,000 msgs / month</option>
                </select>
              </div>
            </div>
          </div>

          {/* Comparison Output */}
          <div className="rounded-[16px] border-2 border-[#171717] bg-[#FFFBF2] p-6 space-y-4 lg:col-span-5 retro-shadow h-fit">
            <h2 className="font-heading text-[20px] font-bold text-[#171717]">
              Annual Cash Outlay (Incl. 18% GST)
            </h2>

            <div className="rounded-[12px] border border-[#E5E2DC] bg-white p-4 space-y-1.5 text-[13px] tabular-nums">
              <p className="font-mono text-[11px] font-semibold uppercase text-[#525252]">
                Bundled Quote Estimate
              </p>
              <p className="flex justify-between">
                <span>Ex-GST ({formatInr(rupeesToPaise(baseAnnualRupees))} + add-ons)</span>
                <span className="font-mono">{formatInr(bundleWithGst.basePaise)}</span>
              </p>
              <p className="flex justify-between text-[#B45309]">
                <span>Deadweight 18% GST (no ITC)</span>
                <span className="font-mono">+{formatInr(bundleWithGst.gstPaise)}</span>
              </p>
              <p className="flex justify-between border-t border-[#E5E2DC] pt-2 text-[16px] font-bold text-[#171717]">
                <span>True Out-of-Pocket</span>
                <span className="font-mono">{formatInr(bundleWithGst.totalInclusivePaise)}</span>
              </p>
            </div>

            <div className="rounded-[12px] border-2 border-[#15803D] bg-[#DCFCE7]/50 p-4 space-y-1.5 text-[13px] tabular-nums">
              <p className="font-mono text-[11px] font-semibold uppercase text-[#14532D]">
                Ziyavo {ziyavoTier === "starter" ? "Starter" : "Growth"}* (KDS + QR + Waiter Included)
              </p>
              <p className="flex justify-between">
                <span>Ex-GST Annual (2 mos free)</span>
                <span className="font-mono">{formatInr(ziyavoWithGst.basePaise)}</span>
              </p>
              <p className="flex justify-between text-[#14532D]">
                <span>18% GST (shown upfront)</span>
                <span className="font-mono">+{formatInr(ziyavoWithGst.gstPaise)}</span>
              </p>
              <p className="flex justify-between border-t border-[#15803D]/30 pt-2 text-[16px] font-black text-[#14532D]">
                <span>True Out-of-Pocket</span>
                <span className="font-mono">{formatInr(ziyavoWithGst.totalInclusivePaise)}</span>
              </p>
            </div>

            {annualDiffPaise > 0 ? (
              <p className="rounded-[10px] border border-[#15803D]/30 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#14532D] tabular-nums">
                Estimated annual difference: {formatInr(annualDiffPaise)} lower with bundled features included.
              </p>
            ) : (
              <p className="rounded-[10px] border border-[#E5E2DC] bg-white px-3.5 py-2 text-[13px] text-[#525252] tabular-nums">
                Your modeled quote is {formatInr(Math.abs(annualDiffPaise))} lower than Ziyavo {ziyavoTier}*; compare live KDS, QR &amp; support scope before deciding.
              </p>
            )}

            {waMsgsPerMonth > 0 ? (
              <p className="text-[12px] leading-[18px] text-[#525252] tabular-nums">
                Optional Meta WhatsApp pass-through ({waMsgsPerMonth * 12} {waCat} msgs/yr + 18% GST):{" "}
                <strong className="text-[#171717]">{formatInr(waAnnual.totalPaise)}/yr</strong> (billed direct, zero markup).
              </p>
            ) : null}

            <p className="text-[11px] leading-[16px] text-[#6B6B6B]">
              *Indicative pre-launch SaaS pricing subject to pilot validation. Standalone 5%-GST Indian restaurants generally cannot claim Input Tax Credit on 18% software GST.
            </p>
          </div>
        </div>
      )}

      {/* Non-pushy bottom CTA */}
      <div className="flex flex-col items-center justify-center gap-3 rounded-[16px] border border-[#E5E2DC] bg-[#F3F1ED] p-6 text-center sm:flex-row">
        <Link
          href="/pricing"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border-2 border-[#171717] bg-white px-6 text-[13px] font-bold text-[#171717]"
        >
          <span>See Ziyavo&apos;s Transparent Pricing</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
        <Link
          href="/demo"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border-2 border-[#171717] bg-[#F5B841] px-6 text-[13px] font-extrabold text-[#171717]"
        >
          <span>Try Interactive Demo</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
