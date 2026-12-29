"use client";

import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";
import type { BillingCycle } from "@/config/pricing";

export interface BillingCycleSwitchProps {
  cycle: BillingCycle;
  onCycleChange: (cycle: BillingCycle) => void;
  id?: string;
  className?: string;
}

/** Accessible Monthly / Annual switch (role="switch" with aria-checked). */
export function BillingCycleSwitch({
  cycle,
  onCycleChange,
  id = "billing-cycle-switch",
  className,
}: BillingCycleSwitchProps) {
  const isAnnual = cycle === "annual";

  return (
    <div
      className={cn(
        "inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-[#E5E2DC] bg-white px-4 py-2",
        className,
      )}
    >
      <label
        htmlFor={id}
        className={cn(
          "cursor-pointer text-[14px] font-semibold transition-colors",
          !isAnnual ? "text-[#171717]" : "text-[#6B6B6B]",
        )}
      >
        Monthly
      </label>
      <SwitchPrimitive.Root
        id={id}
        checked={isAnnual}
        onCheckedChange={(checked) => onCycleChange(checked ? "annual" : "monthly")}
        aria-label="Toggle annual billing (2 months free)"
        className="relative inline-flex h-[28px] w-[52px] shrink-0 cursor-pointer items-center rounded-full border border-transparent bg-[#C7C2B8] transition-colors duration-150 data-[state=checked]:bg-[#C94A16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C94A16]"
      >
        <SwitchPrimitive.Thumb className="pointer-events-none block h-[22px] w-[22px] translate-x-[3px] rounded-full bg-white shadow-sm transition-transform duration-150 data-[state=checked]:translate-x-[27px]" />
      </SwitchPrimitive.Root>
      <label
        htmlFor={id}
        className={cn(
          "inline-flex cursor-pointer items-center gap-2 text-[14px] font-semibold transition-colors",
          isAnnual ? "text-[#171717]" : "text-[#6B6B6B]",
        )}
      >
        <span>Annual</span>
        <span className="rounded-full border border-[#15803D]/25 bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-semibold leading-none text-[#14532D]">
          2 months free
        </span>
      </label>
    </div>
  );
}
