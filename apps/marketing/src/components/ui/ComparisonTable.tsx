"use client";

import * as React from "react";
import { CheckCircle2, MinusCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export type ComparisonStatus = "yes" | "partial" | "no";

export interface ComparisonCell {
  status: ComparisonStatus;
  label: string;
}

export interface ComparisonRow {
  criteria: string;
  truptra: ComparisonCell;
  legacyBundles: ComparisonCell;
  basicCounter: ComparisonCell;
}

export interface ComparisonTableProps {
  rows: readonly ComparisonRow[];
  footnote?: string;
  className?: string;
}

function StatusCell({ cell, emphasize = false }: { cell: ComparisonCell; emphasize?: boolean }) {
  const Icon =
    cell.status === "yes"
      ? CheckCircle2
      : cell.status === "partial"
        ? MinusCircle
        : XCircle;

  const iconColor =
    cell.status === "yes"
      ? "text-[#15803D]"
      : cell.status === "partial"
        ? "text-[#B45309]"
        : "text-[#B91C1C]";

  return (
    <div className="flex items-start gap-2">
      <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", iconColor)} aria-hidden="true" />
      <span
        className={cn(
          "text-[14px] leading-[20px]",
          emphasize ? "font-semibold text-[#171717]" : "text-[#525252]",
        )}
      >
        {cell.label}
      </span>
    </div>
  );
}

/**
 * Semantic 4-column comparison table on >=768px and clean 2-column competitor-picker cards
 * on <768px so there is zero horizontal table clipping down to 320px.
 */
export function ComparisonTable({ rows, footnote, className }: ComparisonTableProps) {
  const [selectedAlternative, setSelectedAlternative] = React.useState<
    "legacyBundles" | "basicCounter"
  >("legacyBundles");

  const alternativeLabel =
    selectedAlternative === "legacyBundles"
      ? "Legacy POS Bundles"
      : "Basic Counter Apps";

  return (
    <div className={cn("w-full", className)}>
      {/* Desktop & Tablet semantic table */}
      <div className="hidden md:block overflow-hidden rounded-[12px] border border-[#E5E2DC] bg-white">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E5E2DC] bg-[#F3F1ED]">
              <th
                scope="col"
                className="w-[26%] px-5 py-4 font-heading text-[14px] font-semibold text-[#171717]"
              >
                Decision Criteria
              </th>
              <th
                scope="col"
                className="w-[26%] border-x-2 border-t-2 border-[#C94A16] bg-[#FFF3ED] px-5 py-4 font-heading text-[15px] font-bold text-[#171717]"
              >
                {siteConfig.brandName}
              </th>
              <th
                scope="col"
                className="w-[24%] px-5 py-4 font-heading text-[14px] font-semibold text-[#525252]"
              >
                Legacy POS Bundles
              </th>
              <th
                scope="col"
                className="w-[24%] px-5 py-4 font-heading text-[14px] font-semibold text-[#525252]"
              >
                Basic Counter Apps
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E2DC]">
            {rows.map((row) => (
              <tr key={row.criteria}>
                <th
                  scope="row"
                  className="px-5 py-4 align-top text-[14px] font-semibold leading-[20px] text-[#171717]"
                >
                  {row.criteria}
                </th>
                <td className="border-x-2 border-[#C94A16]/85 bg-[#FFF3ED]/60 px-5 py-4 align-top">
                  <StatusCell cell={row.truptra} emphasize />
                </td>
                <td className="px-5 py-4 align-top">
                  <StatusCell cell={row.legacyBundles} />
                </td>
                <td className="px-5 py-4 align-top">
                  <StatusCell cell={row.basicCounter} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile stacked picker cards (<768px) */}
      <div className="space-y-4 md:hidden">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="comparison-alternative-select"
            className="text-[13px] font-semibold text-[#525252]"
          >
            Compare {siteConfig.brandName} against:
          </label>
          <select
            id="comparison-alternative-select"
            value={selectedAlternative}
            onChange={(e) =>
              setSelectedAlternative(
                e.target.value === "basicCounter" ? "basicCounter" : "legacyBundles",
              )
            }
            className="min-h-[44px] w-full rounded-[8px] border border-[#C7C2B8] bg-white px-3.5 text-[14px] font-medium text-[#171717]"
          >
            <option value="legacyBundles">Legacy POS Bundles</option>
            <option value="basicCounter">Basic Counter Apps</option>
          </select>
        </div>

        <div className="space-y-3">
          {rows.map((row) => (
            <div
              key={row.criteria}
              className="overflow-hidden rounded-[12px] border border-[#E5E2DC] bg-white"
            >
              <div className="border-b border-[#E5E2DC] bg-[#F3F1ED] px-4 py-2.5 text-[14px] font-semibold text-[#171717]">
                {row.criteria}
              </div>
              <div className="divide-y divide-[#E5E2DC]">
                <div className="bg-[#FFF3ED]/70 px-4 py-3">
                  <p className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.02em] text-[#A93B0E]">
                    {siteConfig.brandName}
                  </p>
                  <StatusCell cell={row.truptra} emphasize />
                </div>
                <div className="px-4 py-3">
                  <p className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.02em] text-[#6B6B6B]">
                    {alternativeLabel}
                  </p>
                  <StatusCell cell={row[selectedAlternative]} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {footnote ? (
        <p className="mt-3 text-[13px] leading-[19px] text-[#6B6B6B]">{footnote}</p>
      ) : null}
    </div>
  );
}
