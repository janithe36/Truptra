"use client";

import * as React from "react";
import { ArrowRightLeft, BellRing, CheckCircle2, ChefHat, Sparkles } from "lucide-react";
import type { DemoTable, FloorZone, TableStatus } from "@/data/demo-seed";
import { formatInr } from "@/lib/money";
import { useDemoStore } from "@/components/demo/DemoStoreProvider";
import { ActionDrawer } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<
  TableStatus,
  { label: string; bg: string; border: string; text: string }
> = {
  AVAILABLE: { label: "AVAILABLE", bg: "bg-white", border: "border-[#E5E2DC]", text: "text-[#525252]" },
  BROWSING: { label: "BROWSING", bg: "bg-[#DBEAFE]/55", border: "border-[#1D4ED8]/35", text: "text-[#1E3A8A]" },
  NEW_ORDER: { label: "NEW ORDER", bg: "bg-[#FFF3ED]", border: "border-[#C94A16]/50", text: "text-[#A93B0E]" },
  COOKING: { label: "COOKING", bg: "bg-[#FEF3C7]/75", border: "border-[#B45309]/40", text: "text-[#78350F]" },
  EATING: { label: "EATING", bg: "bg-[#DCFCE7]/60", border: "border-[#15803D]/35", text: "text-[#14532D]" },
  NEEDS_HELP: { label: "NEEDS HELP", bg: "bg-[#FEE2E2]", border: "border-[#B91C1C]", text: "text-[#7F1D1D]" },
  BILL_DUE: { label: "BILL DUE", bg: "bg-[#F3F1ED]", border: "border-[#171717]/45", text: "text-[#171717]" },
  CLEANING: { label: "CLEANING", bg: "bg-[#F3F1ED]/70", border: "border-dashed border-[#C7C2B8]", text: "text-[#525252]" },
};

export function FloorMapSim() {
  const tables = useDemoStore((s) => s.tables);
  const waiterAlerts = useDemoStore((s) => s.waiterAlerts);
  const sendTableOrderToKitchen = useDemoStore((s) => s.sendTableOrderToKitchen);
  const resolveWaiterAlert = useDemoStore((s) => s.resolveWaiterAlert);
  const transferTable = useDemoStore((s) => s.transferTable);
  const markTableClean = useDemoStore((s) => s.markTableClean);

  const [zone, setZone] = React.useState<FloorZone>("Main Hall");
  const [selectedId, setSelectedId] = React.useState<string | null>(null);

  const visibleTables = tables.filter((t) => t.zone === zone);
  const selected: DemoTable | undefined = tables.find((t) => t.id === selectedId);
  const tableBillTotal = (t: DemoTable) =>
    t.items.reduce((sum, i) => sum + i.unitPricePaise * i.quantity, 0);

  return (
    <div className="p-4 sm:p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2" role="tablist" aria-label="Floor zones">
          {(["Main Hall", "Garden Deck"] as const).map((z) => (
            <button
              key={z}
              type="button"
              role="tab"
              aria-selected={zone === z}
              onClick={() => setZone(z)}
              className={cn(
                "min-h-[44px] rounded-[8px] border px-4 text-[13px] font-semibold cursor-pointer",
                zone === z
                  ? "border-[#171717] bg-[#171717] text-white"
                  : "border-[#E5E2DC] bg-white text-[#525252] hover:bg-[#F3F1ED]",
              )}
            >
              {z}
            </button>
          ))}
        </div>
        <p className="text-[12px] text-[#6B6B6B]">
          Tap any table (try <strong className="text-[#B91C1C]">T5 · NEEDS HELP</strong>) to open its Action Drawer.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {visibleTables.map((table) => {
          const style = STATUS_STYLES[table.status];
          const subtotal = tableBillTotal(table);
          const grandApprox = subtotal + Math.floor((subtotal * 5 + 50) / 100);
          return (
            <button
              key={table.id}
              type="button"
              data-testid={`floor-table-${table.id}`}
              onClick={() => setSelectedId(table.id)}
              className={cn(
                "flex min-h-[126px] flex-col justify-between rounded-[12px] border-2 p-3.5 text-left transition-colors hover:border-[#C94A16] cursor-pointer",
                style.bg,
                style.border,
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-heading text-[18px] font-bold text-[#171717]">
                  {table.id}
                </span>
                <span className={cn("inline-flex items-center gap-1 font-mono text-[10px] font-bold", style.text)}>
                  {table.status === "NEEDS_HELP" ? (
                    <span className="animate-live-pulse h-2 w-2 rounded-full bg-[#B91C1C]" aria-hidden="true" />
                  ) : null}
                  {style.label}
                </span>
              </div>

              <div className="space-y-1">
                <p className="text-[12px] text-[#525252]">
                  {table.seats} seats {table.guests > 0 ? `· ${table.guests} guests` : ""}
                </p>
                {subtotal > 0 ? (
                  <p className="font-mono text-[13px] font-bold text-[#171717] tabular-nums">
                    {formatInr(grandApprox, { showDecimals: false })} incl. GST
                  </p>
                ) : (
                  <p className="text-[12px] text-[#6B6B6B]">No active bill</p>
                )}
                {table.helpNote ? (
                  <p className="text-[11px] font-semibold text-[#7F1D1D] truncate">
                    {table.helpNote}
                  </p>
                ) : null}
              </div>
            </button>
          );
        })}
      </div>

      <ActionDrawer
        open={selected !== undefined}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null);
        }}
        title={selected ? `${selected.label} (${selected.zone})` : "Table Actions"}
        description={selected ? `Status: ${STATUS_STYLES[selected.status].label} · ${selected.seats} seats` : undefined}
      >
        {selected ? (
          <div className="space-y-5">
            {selected.items.length > 0 ? (
              <div className="rounded-[10px] border border-[#E5E2DC] bg-white p-3.5 space-y-1.5 text-[13px]">
                <p className="font-mono text-[11px] font-semibold uppercase text-[#6B6B6B]">
                  Active Items
                </p>
                {selected.items.map((i) => (
                  <div key={i.id} className="flex justify-between tabular-nums">
                    <span>{i.quantity}× {i.name}</span>
                    <span className="font-mono">{formatInr(i.unitPricePaise * i.quantity)}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="rounded-[10px] border border-[#E5E2DC] bg-white p-3.5 text-[13px] text-[#525252]">
                Table currently has no active order items.
              </p>
            )}

            <div className="space-y-2.5">
              <Button
                variant="primary"
                size="md"
                className="w-full justify-start"
                onClick={() => {
                  sendTableOrderToKitchen(selected.id);
                  setSelectedId(null);
                }}
              >
                <ChefHat className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Send Order to Kitchen</span>
              </Button>

              {waiterAlerts.some((a) => a.tableId === selected.id && !a.resolved) ? (
                <Button
                  variant="whatsapp"
                  size="md"
                  className="w-full justify-start"
                  onClick={() => {
                    const alert = waiterAlerts.find((a) => a.tableId === selected.id && !a.resolved);
                    if (alert) resolveWaiterAlert(alert.id);
                  }}
                >
                  <BellRing className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Resolve Water / Help Call</span>
                </Button>
              ) : null}

              <Button
                variant="outline"
                size="md"
                className="w-full justify-start"
                onClick={() => {
                  const dest = selected.id === "T5" ? "T8" : "T4";
                  transferTable(selected.id, dest);
                  setSelectedId(null);
                }}
              >
                <ArrowRightLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Transfer {selected.id} → {selected.id === "T5" ? "T8 (Garden Deck)" : "T4"}</span>
              </Button>

              <Button
                variant="outline"
                size="md"
                className="w-full justify-start"
                onClick={() => {
                  markTableClean(selected.id);
                  setSelectedId(null);
                }}
              >
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Mark Table Clean (AVAILABLE)</span>
              </Button>
            </div>

            <p className="flex items-center gap-2 text-[12px] text-[#525252]">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
              Changes synchronize live across KDS, Waiter App &amp; POS tabs.
            </p>
          </div>
        ) : null}
      </ActionDrawer>
    </div>
  );
}
