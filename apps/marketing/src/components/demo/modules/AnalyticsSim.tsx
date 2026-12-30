"use client";

import * as React from "react";
import { FileSpreadsheet } from "lucide-react";
import { formatInr, roundHalfUpDiv } from "@/lib/money";
import { useDemoStore } from "@/components/demo/DemoStoreProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/utils";

const SEVEN_DAY_SAMPLE = [
  { label: "Mon", paise: 3_620_000 },
  { label: "Tue", paise: 3_940_000 },
  { label: "Wed", paise: 4_180_000 },
  { label: "Thu", paise: 4_490_000 },
  { label: "Fri", paise: 6_120_000 },
  { label: "Sat", paise: 7_480_000 },
  { label: "Sun", paise: 6_890_000 },
] as const;

export function AnalyticsSim() {
  const analytics = useDemoStore((s) => s.analytics);
  const [view, setView] = React.useState<"today" | "7day">("today");
  const [gstrOpen, setGstrOpen] = React.useState(false);

  const aovPaise =
    analytics.ordersToday > 0
      ? roundHalfUpDiv(analytics.netSalesPaise, analytics.ordersToday)
      : 0;

  const chartData =
    view === "today"
      ? analytics.hourlyRevenuePaise.map((h) => ({ label: h.hour, paise: h.amountPaise }))
      : SEVEN_DAY_SAMPLE;
  const maxBar = Math.max(...chartData.map((d) => d.paise), 1);

  return (
    <div className="p-4 sm:p-5 space-y-5">
      {/* Live Today KPI Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-[12px] border border-[#E5E2DC] bg-[#FAF9F7] p-3.5">
          <p className="font-mono text-[10px] font-semibold uppercase text-[#6B6B6B]">
            Active Tables
          </p>
          <p className="mt-1 font-heading text-[24px] font-bold text-[#171717] tabular-nums">
            {analytics.activeTablesCount}
          </p>
        </div>
        <div className="rounded-[12px] border border-[#E5E2DC] bg-[#FAF9F7] p-3.5">
          <p className="font-mono text-[10px] font-semibold uppercase text-[#6B6B6B]">
            Orders Today
          </p>
          <p
            data-testid="analytics-orders-today"
            className="mt-1 font-heading text-[24px] font-bold text-[#171717] tabular-nums"
          >
            {analytics.ordersToday}
          </p>
        </div>
        <div className="rounded-[12px] border border-[#C94A16]/35 bg-[#FFF3ED] p-3.5">
          <p className="font-mono text-[10px] font-semibold uppercase text-[#A93B0E]">
            Net Sales (Ex-GST)
          </p>
          <p
            data-testid="analytics-net-sales"
            className="mt-1 font-heading text-[22px] font-bold text-[#171717] tabular-nums"
          >
            {formatInr(analytics.netSalesPaise, { showDecimals: false })}
          </p>
        </div>
        <div className="rounded-[12px] border border-[#E5E2DC] bg-[#FAF9F7] p-3.5">
          <p className="font-mono text-[10px] font-semibold uppercase text-[#6B6B6B]">
            Avg Order Value
          </p>
          <p className="mt-1 font-heading text-[22px] font-bold text-[#171717] tabular-nums">
            {formatInr(aovPaise, { showDecimals: false })}
          </p>
        </div>
      </div>

      {/* View Toggle + GSTR-1 Preview */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-[8px] border border-[#E5E2DC] bg-[#F3F1ED] p-1">
          <button
            type="button"
            onClick={() => setView("today")}
            className={cn(
              "min-h-[36px] rounded-[6px] px-3 text-[12px] font-semibold cursor-pointer",
              view === "today" ? "bg-white text-[#171717]" : "text-[#525252]",
            )}
          >
            Today (Phase 1 Live)
          </button>
          <button
            type="button"
            onClick={() => setView("7day")}
            className={cn(
              "min-h-[36px] rounded-[6px] px-3 text-[12px] font-semibold cursor-pointer",
              view === "7day" ? "bg-white text-[#171717]" : "text-[#525252]",
            )}
          >
            Sample 7-Day (Phase 2)
          </button>
        </div>

        <Button variant="outline" size="sm" onClick={() => setGstrOpen(true)}>
          <FileSpreadsheet className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Preview GSTR-1 CSV Columns</span>
        </Button>
      </div>

      {/* Revenue Bar Chart (pure CSS bars — zero chart bundle bloat) */}
      <div className="rounded-[12px] border border-[#E5E2DC] bg-white p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <p className="font-heading text-[15px] font-bold text-[#171717]">
            {view === "today" ? "Hourly Revenue (Sample Day)" : "7-Day Revenue Trend (Sample)"}
          </p>
          <Badge variant={view === "today" ? "mvp-dev" : "planned"}>
            {view === "today" ? "Core MVP · Phase 1" : "Planned · Phase 2"}
          </Badge>
        </div>
        <div className="grid grid-cols-8 gap-2 items-end h-[140px] pt-4">
          {chartData.map((bar) => {
            const pct = Math.max(8, Math.round((bar.paise / maxBar) * 100));
            return (
              <div key={bar.label} className="flex h-full flex-col items-center justify-end gap-1.5">
                <div
                  title={`${bar.label}: ${formatInr(bar.paise, { showDecimals: false })}`}
                  className="w-full rounded-t-[6px] bg-[#C94A16]"
                  style={{ height: `${pct}%` }}
                />
                <span className="font-mono text-[10px] text-[#6B6B6B]">{bar.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Payment Mix + Top Dishes */}
        <div className="rounded-[12px] border border-[#E5E2DC] bg-[#FAF9F7] p-4 space-y-4">
          <div className="space-y-2">
            <p className="font-heading text-[14px] font-bold text-[#171717]">
              Payment Mix (Sample)
            </p>
            <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#E5E2DC]">
              <div className="bg-[#15803D]" style={{ width: `${analytics.upiSharePercent}%` }} />
              <div className="bg-[#1D4ED8]" style={{ width: `${analytics.cardSharePercent}%` }} />
              <div className="bg-[#B45309]" style={{ width: `${analytics.cashSharePercent}%` }} />
            </div>
            <div className="flex flex-wrap gap-3 font-mono text-[11px] tabular-nums">
              <span className="text-[#14532D]">UPI {analytics.upiSharePercent}%</span>
              <span className="text-[#1E3A8A]">Card {analytics.cardSharePercent}%</span>
              <span className="text-[#78350F]">Cash {analytics.cashSharePercent}%</span>
            </div>
          </div>

          <div className="space-y-2 border-t border-[#E5E2DC] pt-3">
            <p className="font-heading text-[14px] font-bold text-[#171717]">Top 5 Dishes</p>
            <ul className="space-y-1.5 text-[12px] tabular-nums">
              {analytics.topDishes.map((d) => (
                <li key={d.name} className="flex justify-between">
                  <span className="text-[#171717]">{d.name}</span>
                  <span className="font-mono text-[#525252]">{d.count} sold</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Void & Discount Audit Log */}
        <div className="rounded-[12px] border border-[#E5E2DC] bg-[#FAF9F7] p-4 space-y-3">
          <p className="font-heading text-[14px] font-bold text-[#171717]">
            Void &amp; Discount Audit Log
          </p>
          <ul className="space-y-2 text-[12px]">
            {analytics.auditLog.map((entry) => (
              <li
                key={entry.id}
                className="rounded-[8px] border border-[#E5E2DC] bg-white p-2.5 space-y-1"
              >
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="font-bold text-[#171717]">
                    {entry.tableId} · {entry.action}
                  </span>
                  <span className="text-[#6B6B6B]">{entry.time}</span>
                </div>
                <p className="text-[#525252]">{entry.reason}</p>
                <p className="font-mono text-[10px] text-[#6B6B6B] tabular-nums">
                  {entry.staff} · {formatInr(entry.amountPaise)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Modal
        open={gstrOpen}
        onOpenChange={setGstrOpen}
        title="GSTR-1 CSV Column Preview (Planned · Phase 2)"
        description="Honest column schema preview — zero fake backend file download."
      >
        <div className="space-y-3 text-[12px]">
          <p className="text-[#525252]">
            Exported CSV rows in Phase 2 map directly to CA-ready GST filing columns:
          </p>
          <div className="overflow-x-auto rounded-[8px] border border-[#E5E2DC] bg-[#FAF9F7] p-3 font-mono text-[11px] text-[#171717]">
            <p className="font-bold whitespace-nowrap">
              invoice_no, invoice_date, pos_type, taxable_paise, cgst_rate, cgst_paise, sgst_rate, sgst_paise, total_paise
            </p>
            <p className="mt-2 text-[#525252] whitespace-nowrap">
              INV-2627-000214, 2026-12-30, B2C_SMALL, 120000, 2.5, 3000, 2.5, 3000, 126000
            </p>
          </div>
        </div>
      </Modal>
    </div>
  );
}
