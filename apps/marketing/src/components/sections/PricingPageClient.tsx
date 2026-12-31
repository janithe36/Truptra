"use client";

import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { Info } from "lucide-react";
import {
  INDICATIVE_PLANS,
  INDICATIVE_PRICING_DISCLAIMER,
  PASS_THROUGH_RATES,
  type BillingCycle,
} from "@/config/pricing";
import { calculateWhatsAppCampaignCost, formatInr } from "@/lib/money";
import { BillingCycleSwitch, PricingCard } from "@/components/ui/PricingCard";
import { cn } from "@/lib/utils";

const WA_VOLUMES = [100, 500, 1000] as const;

/**
 * Full /pricing interactive controls:
 * - Monthly / Annual (2 Months Free) switch
 * - 18% GST Outlay Toggle (always displays BOTH pre-GST and GST-inclusive cash figures)
 * - Meta WhatsApp India sub-paise integer calculator (8631 = ₹0.8631 marketing, 1150 = ₹0.1150 utility)
 */
export function PricingPageClient() {
  const [cycle, setCycle] = React.useState<BillingCycle>("monthly");
  const [showGstInclusive, setShowGstInclusive] = React.useState<boolean>(true);
  const [waCount, setWaCount] = React.useState<number>(100);
  const [waCategory, setWaCategory] = React.useState<"marketing" | "utility">("marketing");

  const waEstimate = calculateWhatsAppCampaignCost(waCount, waCategory, 18);

  return (
    <div className="space-y-12">
      {/* Controls bar */}
      <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
        <BillingCycleSwitch cycle={cycle} onCycleChange={setCycle} />

        <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-[#E5E2DC] bg-white px-4 py-2">
          <label
            htmlFor="gst-outlay-toggle"
            className="cursor-pointer text-[14px] font-semibold text-[#171717]"
          >
            Headline Total:
          </label>
          <SwitchPrimitive.Root
            id="gst-outlay-toggle"
            checked={showGstInclusive}
            onCheckedChange={setShowGstInclusive}
            aria-label="Toggle 18 percent GST inclusive outlay display"
            className="relative inline-flex h-[28px] w-[52px] shrink-0 cursor-pointer items-center rounded-full border border-transparent bg-[#C7C2B8] transition-colors duration-150 data-[state=checked]:bg-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C94A16]"
          >
            <SwitchPrimitive.Thumb className="pointer-events-none block h-[22px] w-[22px] translate-x-[3px] rounded-full bg-white shadow-sm transition-transform duration-150 data-[state=checked]:translate-x-[27px]" />
          </SwitchPrimitive.Root>
          <span className="text-[13px] font-semibold text-[#525252]">
            {showGstInclusive ? "Incl. 18% GST Outlay" : "Pre-GST Base (+ 18% shown below)"}
          </span>
        </div>
      </div>

      {/* 4 indicative plans */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {INDICATIVE_PLANS.map((plan) => (
          <PricingCard
            key={plan.id}
            plan={plan}
            cycle={cycle}
            showGstInclusive={showGstInclusive}
          />
        ))}
      </div>

      {/* Mandatory GST / non-ITC callout */}
      <div className="flex items-start gap-3 rounded-[12px] border border-[#B45309]/30 bg-[#FEF3C7]/65 p-5 text-[14px] leading-[21px] text-[#78350F]">
        <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <div className="space-y-1">
          <p className="font-semibold">
            *Indicative Pre-Launch Pricing — Subject to Pilot Validation
          </p>
          <p>
            {INDICATIVE_PRICING_DISCLAIMER}
          </p>
        </div>
      </div>

      {/* Pass-through transparency table + Meta WhatsApp calculator */}
      <section aria-labelledby="passthrough-heading" className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-[12px] border border-[#E5E2DC] bg-white p-6 lg:col-span-7">
          <h2
            id="passthrough-heading"
            className="font-heading text-[20px] font-bold leading-[26px] tracking-[-0.015em] text-[#171717]"
          >
            Third-Party Pass-Through Rates (Zero Markup)
          </h2>
          <p className="mt-1 text-[14px] text-[#525252]">
            Truptra takes 0% commission on dine-in orders. External rails settle directly under your own accounts.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[420px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-[#E5E2DC] bg-[#F3F1ED]">
                  <th scope="col" className="px-3 py-2.5 font-semibold text-[#171717]">
                    Channel
                  </th>
                  <th scope="col" className="px-3 py-2.5 font-semibold text-[#171717]">
                    Indicative Rate
                  </th>
                  <th scope="col" className="px-3 py-2.5 font-semibold text-[#171717]">
                    Phase
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E2DC]">
                <tr>
                  <th scope="row" className="px-3 py-3 font-medium text-[#171717]">
                    Counter UPI / Cash
                  </th>
                  <td className="px-3 py-3 text-[#525252]">{PASS_THROUGH_RATES.counterUpiMdr}</td>
                  <td className="px-3 py-3 font-mono text-[12px] text-[#1E3A8A]">Phase 1</td>
                </tr>
                <tr>
                  <th scope="row" className="px-3 py-3 font-medium text-[#171717]">
                    Razorpay Online PG
                  </th>
                  <td className="px-3 py-3 text-[#525252]">
                    {PASS_THROUGH_RATES.razorpayStandardPg}
                  </td>
                  <td className="px-3 py-3 font-mono text-[12px] text-[#78350F]">Phase 2</td>
                </tr>
                <tr>
                  <th scope="row" className="px-3 py-3 font-medium text-[#171717]">
                    Razorpay Dynamic UPI QR
                  </th>
                  <td className="px-3 py-3 text-[#525252]">
                    {PASS_THROUGH_RATES.razorpayDynamicUpiQr}
                  </td>
                  <td className="px-3 py-3 font-mono text-[12px] text-[#78350F]">Phase 2</td>
                </tr>
                <tr>
                  <th scope="row" className="px-3 py-3 font-medium text-[#171717]">
                    Meta WhatsApp Utility
                  </th>
                  <td className="px-3 py-3 text-[#525252] tabular-nums">
                    ₹0.1150 / msg ex-GST (+ 18% GST)
                  </td>
                  <td className="px-3 py-3 font-mono text-[12px] text-[#78350F]">Phase 3</td>
                </tr>
                <tr>
                  <th scope="row" className="px-3 py-3 font-medium text-[#171717]">
                    Meta WhatsApp Marketing
                  </th>
                  <td className="px-3 py-3 text-[#525252] tabular-nums">
                    ₹0.8631 / msg ex-GST (+ 18% GST)
                  </td>
                  <td className="px-3 py-3 font-mono text-[12px] text-[#78350F]">Phase 3</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-[12px] border border-[#E5E2DC] bg-white p-6 lg:col-span-5 space-y-4">
          <div className="space-y-1">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#78350F]">
              Planned · Phase 3 Estimator
            </p>
            <h3 className="font-heading text-[18px] font-bold text-[#171717]">
              Meta WhatsApp India Cost Check
            </h3>
            <p className="text-[13px] leading-[19px] text-[#525252]">
              Integer sub-paise calculation (8631 = ₹0.8631, 1150 = ₹0.1150) rounded half-up once to paise.
            </p>
          </div>

          <div className="flex gap-2">
            {(["marketing", "utility"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setWaCategory(cat)}
                className={cn(
                  "flex-1 min-h-[44px] rounded-[8px] border text-[13px] font-semibold capitalize transition-colors cursor-pointer",
                  waCategory === cat
                    ? "border-[#171717] bg-[#171717] text-white"
                    : "border-[#E5E2DC] bg-[#FAF9F7] text-[#525252] hover:text-[#171717]",
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            {WA_VOLUMES.map((vol) => (
              <button
                key={vol}
                type="button"
                onClick={() => setWaCount(vol)}
                className={cn(
                  "flex-1 min-h-[40px] rounded-[8px] border font-mono text-[13px] font-semibold transition-colors cursor-pointer tabular-nums",
                  waCount === vol
                    ? "border-[#C94A16] bg-[#FFF3ED] text-[#A93B0E]"
                    : "border-[#E5E2DC] bg-white text-[#525252] hover:text-[#171717]",
                )}
              >
                {vol} msgs
              </button>
            ))}
          </div>

          <dl className="space-y-2 rounded-[10px] border border-[#E5E2DC] bg-[#FAF9F7] p-4 text-[14px] tabular-nums">
            <div className="flex items-center justify-between">
              <dt className="text-[#525252]">Ex-GST Subtotal</dt>
              <dd className="font-medium text-[#171717]">
                {formatInr(waEstimate.subtotalPaise)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-[#525252]">18% GST</dt>
              <dd className="font-medium text-[#171717]">
                {formatInr(waEstimate.gstPaise)}
              </dd>
            </div>
            <div className="flex items-center justify-between border-t border-[#E5E2DC] pt-2">
              <dt className="font-semibold text-[#171717]">Total Cash Outlay</dt>
              <dd className="font-heading text-[20px] font-bold text-[#A93B0E]">
                {formatInr(waEstimate.totalPaise)}
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
}
