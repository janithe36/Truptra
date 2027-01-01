"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  INDICATIVE_PLANS,
  INDICATIVE_PRICING_DISCLAIMER,
  PASS_THROUGH_RATES,
  type BillingCycle,
} from "@/config/pricing";
import { calculateWhatsAppCampaignCost, formatInr } from "@/lib/money";
import { BillingCycleSwitch, PricingCard } from "@/components/ui/PricingCard";
import { Button } from "@/components/ui/Button";

const HOMEPAGE_PLAN_IDS = new Set(["founding-pilot", "starter", "growth"]);

/**
 * Homepage Section 9 interactive pricing preview (Founding Pilot first on mobile + Starter + Growth).
 */
export function PricingPreviewSection() {
  const [cycle, setCycle] = React.useState<BillingCycle>("monthly");
  const plans = INDICATIVE_PLANS.filter((p) => HOMEPAGE_PLAN_IDS.has(p.id));
  const wa100 = calculateWhatsAppCampaignCost(100, "marketing", 18);

  return (
    <div className="space-y-8">
      <div className="flex justify-center">
        <BillingCycleSwitch cycle={cycle} onCycleChange={setCycle} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <PricingCard
            key={plan.id}
            plan={plan}
            cycle={cycle}
            showGstInclusive={false}
          />
        ))}
      </div>

      <div className="rounded-[12px] border border-[#E5E2DC] bg-white p-5 space-y-3">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <p className="text-[13px] leading-[20px] text-[#525252]">
            <strong className="font-semibold text-[#171717]">GST Transparency:</strong> *
            {INDICATIVE_PRICING_DISCLAIMER}
          </p>
          <Button asChild variant="outline" size="md" className="shrink-0">
            <Link href="/pricing">
              <span>Full Pricing &amp; GST Breakdown</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-2 border-t border-[#E5E2DC] pt-3 text-[12px] leading-[18px] text-[#6B6B6B] sm:grid-cols-3 tabular-nums">
          <span>Counter UPI: {PASS_THROUGH_RATES.counterUpiMdr}</span>
          <span>Online PG (Phase 2): {PASS_THROUGH_RATES.razorpayStandardPg}</span>
          <span>
            WhatsApp (Phase 3): 100 marketing msgs + 18% GST ={" "}
            <strong className="text-[#171717]">{formatInr(wa100.totalPaise)}</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
