import Link from "next/link";
import { Check } from "lucide-react";
import {
  SAAS_GST_RATE_PERCENT,
  type BillingCycle,
  type IndicativePlan,
} from "@/config/pricing";
import { calculateSaasPricingWithGst, formatInr } from "@/lib/money";
import { cn } from "@/lib/utils";
import { Badge } from "./Badge";
import { Button } from "./Button";

export interface PricingCardProps {
  plan: IndicativePlan;
  cycle: BillingCycle;
  showGstInclusive?: boolean;
  className?: string;
}

export function PricingCard({
  plan,
  cycle,
  showGstInclusive = true,
  className,
}: PricingCardProps) {
  const basePaise = cycle === "annual" ? plan.annualPaise : plan.monthlyPaise;
  const pricing = calculateSaasPricingWithGst(basePaise, SAAS_GST_RATE_PERCENT);
  const periodSuffix = cycle === "annual" ? "/yr" : "/mo";
  const badgeVariant =
    plan.id === "founding-pilot"
      ? "available"
      : plan.id === "scale"
        ? "planned"
        : "mvp-dev";

  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-[12px] border p-6 transition-colors duration-150",
        plan.featured
          ? "border-2 border-[#C94A16] bg-[#FFF3ED]"
          : "border-[#E5E2DC] bg-white",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-heading text-[20px] font-bold leading-[26px] tracking-[-0.015em] text-[#171717]">
          {plan.name}
        </h3>
        {plan.badge ? <Badge variant={badgeVariant}>{plan.badge}</Badge> : null}
      </div>

      <p className="mt-2 text-[14px] leading-[21px] text-[#525252]">
        {plan.subtitle}
      </p>

      <div className="mt-5 border-t border-[#E5E2DC] pt-5">
        {plan.isCustom ? (
          <div>
            <p className="font-heading text-[28px] font-bold leading-[34px] tracking-[-0.02em] text-[#171717]">
              Early-Access Pilot
            </p>
            <p className="mt-1.5 font-mono text-[12px] text-[#525252]">
              {plan.footnote}
            </p>
          </div>
        ) : (
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-heading text-[34px] font-bold leading-[40px] tracking-[-0.025em] text-[#171717] tabular-nums">
                {showGstInclusive
                  ? formatInr(pricing.totalInclusivePaise)
                  : formatInr(pricing.basePaise, { showDecimals: false })}
              </span>
              <span className="text-[14px] font-medium text-[#525252]">
                {periodSuffix}*
              </span>
            </div>
            <p className="mt-1.5 text-[13px] leading-[18px] text-[#525252] tabular-nums">
              {showGstInclusive ? (
                <>
                  {formatInr(pricing.basePaise, { showDecimals: false })} + 18% GST (
                  {formatInr(pricing.gstPaise)}) · {plan.unitLabel}
                </>
              ) : (
                <>
                  Ex-GST · + 18% GST ={" "}
                  <strong className="font-semibold text-[#171717]">
                    {formatInr(pricing.totalInclusivePaise)}
                    {periodSuffix}
                  </strong>{" "}
                  · {plan.unitLabel}
                </>
              )}
            </p>
            {plan.footnote ? (
              <p className="mt-1 text-[12px] leading-[17px] text-[#6B6B6B]">
                {plan.footnote}
              </p>
            ) : null}
          </div>
        )}
      </div>

      <ul className="mt-5 flex flex-1 flex-col gap-2.5 text-[14px] leading-[20px] text-[#171717]">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <Check
              className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]"
              aria-hidden="true"
            />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6">
        <Button
          asChild
          variant={plan.featured ? "primary" : "outline"}
          size="md"
          className="w-full"
        >
          <Link href={plan.ctaHref}>{plan.ctaLabel}</Link>
        </Button>
      </div>
    </article>
  );
}

export { BillingCycleSwitch } from "./BillingCycleSwitch";
