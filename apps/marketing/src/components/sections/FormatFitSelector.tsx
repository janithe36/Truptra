"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Info } from "lucide-react";
import { RESTAURANT_FORMATS } from "@/data/modules";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn, withBasePath } from "@/lib/utils";

/**
 * Interactive Indian format-fit selector (sec-formats on /).
 * 2x2 pill grid on mobile, horizontal pills on desktop.
 */
export function FormatFitSelector() {
  const [activeId, setActiveId] = React.useState<string>("casual-dining");
  const active =
    RESTAURANT_FORMATS.find((f) => f.id === activeId) ?? RESTAURANT_FORMATS[0];

  if (!active) return null;

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Select your restaurant format"
        className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center sm:gap-2.5"
      >
        {RESTAURANT_FORMATS.map((fmt, idx) => {
          const isSelected = fmt.id === active.id;
          return (
            <button
              key={fmt.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveId(fmt.id)}
              onKeyDown={(e) => {
                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                e.preventDefault();
                const dir = e.key === "ArrowRight" ? 1 : -1;
                const nextIdx =
                  (idx + dir + RESTAURANT_FORMATS.length) % RESTAURANT_FORMATS.length;
                const nextFmt = RESTAURANT_FORMATS[nextIdx];
                if (!nextFmt) return;
                setActiveId(nextFmt.id);
                const tablist = e.currentTarget.parentElement;
                const nextBtn = tablist?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[nextIdx];
                nextBtn?.focus();
              }}
              className={cn(
                "min-h-[44px] rounded-full border px-4 text-[14px] font-semibold transition-colors duration-150 cursor-pointer",
                isSelected
                  ? "border-[#171717] bg-[#171717] text-white"
                  : "border-[#E5E2DC] bg-white text-[#525252] hover:border-[#C7C2B8] hover:text-[#171717]",
              )}
            >
              {fmt.shortLabel}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="grid grid-cols-1 gap-8 rounded-[16px] border border-[#E5E2DC] bg-white p-5 sm:p-8 lg:grid-cols-12 lg:items-center"
      >
        <div className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant={active.readinessVariant}>{active.readinessLabel}</Badge>
            <span className="font-mono text-[12px] font-medium text-[#6B6B6B]">
              {active.idealTables}
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="font-heading text-[22px] font-bold leading-[28px] tracking-[-0.015em] text-[#171717] sm:text-[26px] sm:leading-[32px]">
              {active.headline}
            </h3>
            <p className="text-[15px] leading-[24px] text-[#525252]">
              {active.description}
            </p>
          </div>

          <ul className="space-y-2 text-[14px] leading-[20px] text-[#171717]">
            {active.workflows.map((wf) => (
              <li key={wf} className="flex items-start gap-2.5">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]"
                  aria-hidden="true"
                />
                <span>{wf}</span>
              </li>
            ))}
          </ul>

          <div className="space-y-2">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#6B6B6B]">
              Runs on Hardware You Already Own
            </p>
            <div className="flex flex-wrap gap-2">
              {active.hardwareChips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-[#E5E2DC] bg-[#F3F1ED] px-3 py-1 text-[12px] font-medium text-[#171717]"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <p className="flex items-start gap-2 rounded-[10px] border border-[#E5E2DC] bg-[#FAF9F7] px-3.5 py-2.5 text-[13px] leading-[19px] text-[#525252]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C94A16]" aria-hidden="true" />
            <span>{active.honestNote}</span>
          </p>

          <div>
            <Button asChild variant="outline" size="md">
              <Link href={`/for-restaurants#${active.id}`}>
                <span>Read the Full Format Fit Guide</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-[#E5E2DC] bg-[#F3F1ED]">
            <Image
              src={withBasePath(active.imagePath)}
              alt={active.imageAlt}
              width={800}
              height={500}
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mt-2 text-center font-mono text-[11px] text-[#6B6B6B]">
            Local architectural diagram (16:10 · zero external hotlinks)
          </p>
        </div>
      </div>
    </div>
  );
}
