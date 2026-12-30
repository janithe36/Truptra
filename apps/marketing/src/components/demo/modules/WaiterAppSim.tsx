"use client";

import * as React from "react";
import { BellRing, CheckCircle2, ChefHat, ShieldAlert } from "lucide-react";
import { DEMO_SAMPLE_OUTLET } from "@/data/demo-seed";
import { formatInr, rupeesToPaise } from "@/lib/money";
import { useDemoStore } from "@/components/demo/DemoStoreProvider";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function WaiterAppSim() {
  const alerts = useDemoStore((s) => s.waiterAlerts);
  const approvalGate = useDemoStore((s) => s.approvalGateEnabled);
  const qrOrders = useDemoStore((s) => s.qrOrders);
  const resolveWaiterAlert = useDemoStore((s) => s.resolveWaiterAlert);
  const approvePendingOrder = useDemoStore((s) => s.approvePendingOrder);
  const toggleApprovalGate = useDemoStore((s) => s.toggleApprovalGate);
  const placeOrder = useDemoStore((s) => s.placeOrder);

  const [manualTable, setManualTable] = React.useState<"T2" | "T4">("T2");
  const [chaiQty, setChaiQty] = React.useState(2);
  const [samosaQty, setSamosaQty] = React.useState(1);

  const activeAlerts = alerts.filter((a) => !a.resolved);
  const pendingOrders = qrOrders.filter((o) => o.status === "PENDING_APPROVAL");

  const handleManualSend = () => {
    const items = [];
    if (chaiQty > 0) {
      items.push({
        id: `w-chai-${Date.now()}`,
        dishId: "masala-chai",
        name: "Masala Chai",
        station: "DRINKS" as const,
        unitPricePaise: rupeesToPaise(60),
        quantity: chaiQty,
      });
    }
    if (samosaQty > 0) {
      items.push({
        id: `w-sam-${Date.now()}`,
        dishId: "samosa",
        name: "Samosa",
        station: "TANDOOR" as const,
        unitPricePaise: rupeesToPaise(60),
        quantity: samosaQty,
      });
    }
    if (items.length === 0) return;
    placeOrder({ tableId: manualTable, source: "WAITER", items });
  };

  return (
    <div className="p-4 sm:p-5 flex justify-center">
      <div className="w-full max-w-[375px] overflow-hidden rounded-[24px] border-2 border-[#171717] bg-white shadow-sm">
        <div className="flex items-center justify-between bg-[#171717] px-4 py-2.5 text-white">
          <span className="font-heading text-[13px] font-bold">
            Waiter: {DEMO_SAMPLE_OUTLET.waiterName}
          </span>
          <span className="font-mono text-[10px] text-[#86EFAC]">TABLES T1–T6</span>
        </div>

        <div className="p-3.5 space-y-4">
          {/* Pinned Live Alerts Strip */}
          <div className="space-y-2" data-testid="waiter-alerts-strip">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.04em] text-[#6B6B6B]">
              Live Alerts Strip ({activeAlerts.length})
            </p>
            {activeAlerts.length === 0 ? (
              <p className="rounded-[10px] border border-[#15803D]/25 bg-[#DCFCE7]/50 px-3 py-2.5 text-[12px] font-medium text-[#14532D]">
                All alerts resolved. Floor is calm.
              </p>
            ) : (
              <ul className="space-y-2">
                {activeAlerts.map((alert) => {
                  const isPickup = alert.type === "PICKUP";
                  const isApproval = alert.type === "APPROVAL";
                  return (
                    <li
                      key={alert.id}
                      className={cn(
                        "rounded-[10px] border p-3 space-y-2",
                        isPickup
                          ? "border-[#15803D]/35 bg-[#DCFCE7]/65"
                          : isApproval
                            ? "border-[#1D4ED8]/35 bg-[#DBEAFE]/65"
                            : "border-[#B91C1C]/40 bg-[#FEE2E2]/80",
                      )}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2">
                          {isPickup ? (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                          ) : isApproval ? (
                            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                          ) : (
                            <BellRing className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
                          )}
                          <div>
                            <p className="text-[12px] font-bold text-[#171717]">{alert.message}</p>
                            <p className="font-mono text-[10px] text-[#525252]">{alert.ageLabel}</p>
                          </div>
                        </div>
                      </div>
                      {isApproval && alert.orderId ? (
                        <Button
                          variant="primary"
                          size="sm"
                          className="w-full"
                          onClick={() => approvePendingOrder(alert.orderId ?? "")}
                        >
                          Send to Kitchen →
                        </Button>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full bg-white"
                          onClick={() => resolveWaiterAlert(alert.id)}
                        >
                          Acknowledge → Resolve
                        </Button>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Pending QR approval notice */}
          {pendingOrders.length > 0 ? (
            <div className="rounded-[10px] border border-[#1D4ED8]/30 bg-[#DBEAFE]/45 p-3 text-[12px] text-[#1E3A8A]">
              {pendingOrders.length} QR order(s) waiting for captain approval above.
            </div>
          ) : null}

          {/* 3-Tap Manual Order Entry (non-QR guests) */}
          <div className="rounded-[12px] border border-[#E5E2DC] bg-[#FAF9F7] p-3.5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="font-heading text-[13px] font-bold text-[#171717]">
                3-Tap Manual Order (Non-QR)
              </p>
              <div className="inline-flex gap-1">
                {(["T2", "T4"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setManualTable(t)}
                    className={cn(
                      "min-h-[30px] rounded border px-2 font-mono text-[11px] font-bold cursor-pointer",
                      manualTable === t
                        ? "border-[#171717] bg-[#171717] text-white"
                        : "border-[#E5E2DC] bg-white text-[#525252]",
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 text-[12px] tabular-nums">
              <div className="flex items-center justify-between rounded-[8px] border border-[#E5E2DC] bg-white px-2.5 py-2">
                <span>Masala Chai ({formatInr(6_000, { showDecimals: false })})</span>
                <div className="flex items-center gap-1.5">
                  <button type="button" onClick={() => setChaiQty((q) => Math.max(0, q - 1))} className="h-7 w-7 rounded border border-[#E5E2DC] font-bold cursor-pointer">−</button>
                  <span className="w-5 text-center font-mono font-bold">{chaiQty}</span>
                  <button type="button" onClick={() => setChaiQty((q) => q + 1)} className="h-7 w-7 rounded border border-[#E5E2DC] font-bold cursor-pointer">+</button>
                </div>
              </div>
              <div className="flex items-center justify-between rounded-[8px] border border-[#E5E2DC] bg-white px-2.5 py-2">
                <span>Samosa ({formatInr(6_000, { showDecimals: false })})</span>
                <div className="flex items-center gap-1.5">
                  <button type="button" onClick={() => setSamosaQty((q) => Math.max(0, q - 1))} className="h-7 w-7 rounded border border-[#E5E2DC] font-bold cursor-pointer">−</button>
                  <span className="w-5 text-center font-mono font-bold">{samosaQty}</span>
                  <button type="button" onClick={() => setSamosaQty((q) => q + 1)} className="h-7 w-7 rounded border border-[#E5E2DC] font-bold cursor-pointer">+</button>
                </div>
              </div>
            </div>

            <Button variant="primary" size="md" className="w-full" onClick={handleManualSend}>
              <ChefHat className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Send {manualTable} Order to KDS</span>
            </Button>
          </div>

          {/* Staff Approval Gate toggle */}
          <label
            htmlFor="waiter-approval-gate"
            className="flex min-h-[44px] cursor-pointer items-center justify-between gap-3 rounded-[10px] border border-[#E5E2DC] bg-white px-3 py-2 text-[12px]"
          >
            <span className="font-semibold text-[#171717]">
              Staff Approval Gate (for QR orders)
            </span>
            <input
              id="waiter-approval-gate"
              type="checkbox"
              checked={approvalGate}
              onChange={toggleApprovalGate}
              className="h-4 w-4 accent-[#C94A16]"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
