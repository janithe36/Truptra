"use client";

import * as React from "react";
import { Check, ChevronDown } from "lucide-react";
import { ROADMAP_COLUMNS } from "@/data/modules";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

/**
 * 3-column desktop board / mobile accordion (Phase 1 open by default) per File 05 sec-readiness.
 */
export function ReadinessBoardSection() {
  const [openId, setOpenId] = React.useState<string>("phase-1");

  return (
    <div className="space-y-4">
      {/* Desktop / Tablet 3-column board */}
      <div className="hidden md:grid md:grid-cols-3 gap-6">
        {ROADMAP_COLUMNS.map((col) => (
          <div
            key={col.id}
            className={cn(
              "flex flex-col rounded-[12px] border border-[#E5E2DC] bg-white p-6",
              col.topAccentClass,
            )}
          >
            <div className="space-y-2.5">
              <Badge variant={col.badgeVariant}>{col.statusTag}</Badge>
              <h3 className="font-heading text-[18px] font-bold leading-[24px] tracking-[-0.01em] text-[#171717]">
                {col.phaseTitle}
              </h3>
            </div>
            <ul className="mt-5 space-y-2.5 text-[14px] leading-[20px] text-[#525252]">
              {col.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-[6px] px-1.5 py-1 transition-colors hover:bg-[#FAF9F7]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#525252]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Mobile collapsible accordions (<768px, Phase 1 open by default) */}
      <div className="space-y-3 md:hidden">
        {ROADMAP_COLUMNS.map((col) => {
          const isOpen = openId === col.id;
          return (
            <div
              key={col.id}
              className={cn(
                "overflow-hidden rounded-[12px] border border-[#E5E2DC] bg-white",
                col.topAccentClass,
              )}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? "" : col.id)}
                className="flex min-h-[60px] w-full items-center justify-between gap-3 px-4 py-3 text-left cursor-pointer"
              >
                <div className="space-y-1.5">
                  <Badge variant={col.badgeVariant}>{col.statusTag}</Badge>
                  <h3 className="font-heading text-[16px] font-bold leading-[22px] text-[#171717]">
                    {col.phaseTitle}
                  </h3>
                </div>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-[#525252] transition-transform duration-150",
                    isOpen && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>
              {isOpen ? (
                <ul className="space-y-2 border-t border-[#E5E2DC] px-4 py-4 text-[14px] leading-[20px] text-[#525252]">
                  {col.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#525252]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
