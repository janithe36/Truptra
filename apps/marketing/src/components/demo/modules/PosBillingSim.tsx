"use client";

import * as React from "react";
import { Lock, Plus, Printer, Trash2 } from "lucide-react";
import { DEMO_SAMPLE_OUTLET, type DemoLineItem } from "@/data/demo-seed";
import {
  calculatePosBill,
  formatInr,
  splitBillEqual,
  type GstMode,
  type MixedTenderEntry,
} from "@/lib/money";
import { useDemoStore } from "@/components/demo/DemoStoreProvider";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/utils";

type PosTarget = "T1" | "T5" | "T6" | "WALK_IN";
type SplitMode = "single" | "equal-2" | "equal-3" | "mixed";

export function PosBillingSim() {
  const tables = useDemoStore((s) => s.tables);
  const menu = useDemoStore((s) => s.menu);
  const lastReceipt = useDemoStore((s) => s.lastSettledReceipt);
  const settlePosBill = useDemoStore((s) => s.settlePosBill);

  const [target, setTarget] = React.useState<PosTarget>("T5");
  const [walkInItems, setWalkInItems] = React.useState<DemoLineItem[]>([
    {
      id: "wi-1",
      dishId: "samosa",
      name: "Samosa",
      station: "TANDOOR",
      unitPricePaise: 6_000,
      quantity: 2,
    },
    {
      id: "wi-2",
      dishId: "masala-chai",
      name: "Masala Chai",
      station: "DRINKS",
      unitPricePaise: 6_000,
      quantity: 2,
    },
  ]);
  const [tableOverrides, setTableOverrides] = React.useState<Record<string, DemoLineItem[]>>({});
  const [gstMode, setGstMode] = React.useState<GstMode>("standalone-5");
  const [discountPct, setDiscountPct] = React.useState<number>(0);
  const [discountReason, setDiscountReason] = React.useState<string>("Regular guest courtesy");
  const [pendingHighDiscount, setPendingHighDiscount] = React.useState<number | null>(null);
  const [pinInput, setPinInput] = React.useState("");
  const [pinError, setPinError] = React.useState<string | null>(null);
  const [tipEnabled, setTipEnabled] = React.useState(false);
  const [splitMode, setSplitMode] = React.useState<SplitMode>("equal-2");
  const [receiptOpen, setReceiptOpen] = React.useState(false);
  const [formError, setFormError] = React.useState<string | null>(null);

  const activeTable = tables.find((t) => t.id === target);
  const activeItems =
    target === "WALK_IN"
      ? walkInItems
      : (tableOverrides[target] ?? activeTable?.items ?? []);

  const updateActiveItems = (next: DemoLineItem[]) => {
    if (target === "WALK_IN") {
      setWalkInItems(next);
    } else {
      setTableOverrides((prev) => ({ ...prev, [target]: next }));
    }
  };

  const addQuickItem = (dishId: string) => {
    const dish = menu.find((m) => m.id === dishId);
    if (!dish || dish.soldOut) return;
    const existing = activeItems.find((i) => i.dishId === dishId);
    if (existing) {
      updateActiveItems(
        activeItems.map((i) =>
          i.dishId === dishId ? { ...i, quantity: i.quantity + 1 } : i,
        ),
      );
    } else {
      updateActiveItems([
        ...activeItems,
        {
          id: `pos-${dishId}-${Date.now()}`,
          dishId: dish.id,
          name: dish.name,
          station: dish.station,
          unitPricePaise: dish.fullPaise,
          quantity: 1,
        },
      ]);
    }
  };

  const removeItem = (id: string) => {
    updateActiveItems(activeItems.filter((i) => i.id !== id));
  };

  const bill = calculatePosBill({
    items: activeItems,
    gstMode,
    discountPercent: discountPct,
    serviceChargeBps: 0, // Strictly OFF by default (CCPA / Delhi HC March 2025)
    tipPercent: tipEnabled ? 10 : 0,
  });

  const equal2 = splitBillEqual(bill.grandTotalPaise, 2);
  const equal3 = splitBillEqual(bill.grandTotalPaise, 3);
  const mixedUpi = equal2[0] ?? 0;
  const mixedCash = equal2[1] ?? 0;

  const requestDiscount = (pct: number) => {
    if (pct > 10) {
      setPendingHighDiscount(pct);
      setPinInput("");
      setPinError(null);
      return;
    }
    setDiscountPct(pct);
  };

  const confirmManagerPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === "1234" && pendingHighDiscount !== null) {
      setDiscountPct(pendingHighDiscount);
      setPendingHighDiscount(null);
      setPinError(null);
    } else {
      setPinError("Invalid sample Manager PIN. Use 1234.");
    }
  };

  const handleSettle = () => {
    setFormError(null);
    let tenders: MixedTenderEntry[];
    let splitLabel: string;

    if (splitMode === "equal-2") {
      tenders = [
        { method: "UPI", amountPaise: equal2[0] ?? 0 },
        { method: "UPI", amountPaise: equal2[1] ?? 0 },
      ];
      splitLabel = `Equal 2-way (${formatInr(equal2[0] ?? 0)} + ${formatInr(equal2[1] ?? 0)})`;
    } else if (splitMode === "equal-3") {
      tenders = equal3.map((amt) => ({ method: "UPI" as const, amountPaise: amt }));
      splitLabel = `Equal 3-way (${equal3.map((s) => formatInr(s)).join(" + ")})`;
    } else if (splitMode === "mixed") {
      tenders = [
        { method: "UPI", amountPaise: mixedUpi },
        { method: "CASH", amountPaise: mixedCash },
      ];
      splitLabel = `Mixed Tender (${formatInr(mixedUpi)} UPI + ${formatInr(mixedCash)} Cash)`;
    } else {
      tenders = [{ method: "UPI", amountPaise: bill.grandTotalPaise }];
      splitLabel = "Single UPI";
    }

    const res = settlePosBill({
      tableId: target,
      items: activeItems,
      discountPercent: discountPct,
      discountReason,
      gstMode,
      tipPercent: tipEnabled ? 10 : 0,
      splitLabel,
      tenders,
    });

    if (!res.ok) {
      setFormError(res.error ?? "Unable to settle bill.");
      return;
    }
    setReceiptOpen(true);
  };

  return (
    <div className="p-4 sm:p-5 space-y-5">
      {/* Open table selector */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select POS table or walk-in">
          {(["T1", "T5", "T6", "WALK_IN"] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={target === t}
              onClick={() => {
                setTarget(t);
                setFormError(null);
              }}
              className={cn(
                "min-h-[44px] rounded-[8px] border px-3.5 text-[13px] font-semibold cursor-pointer transition-colors",
                target === t
                  ? "border-[#171717] bg-[#171717] text-white"
                  : "border-[#E5E2DC] bg-white text-[#525252] hover:bg-[#F3F1ED]",
              )}
            >
              {t === "WALK_IN" ? "Walk-In Parcel" : t}
            </button>
          ))}
        </div>

        {/* GST mode switcher */}
        <div className="inline-flex rounded-[8px] border border-[#E5E2DC] bg-[#F3F1ED] p-1">
          <button
            type="button"
            onClick={() => setGstMode("standalone-5")}
            className={cn(
              "min-h-[36px] rounded-[6px] px-2.5 text-[12px] font-semibold cursor-pointer",
              gstMode === "standalone-5" ? "bg-white text-[#171717] shadow-xs" : "text-[#525252]",
            )}
          >
            5% Standalone
          </button>
          <button
            type="button"
            onClick={() => setGstMode("hotel-18")}
            className={cn(
              "min-h-[36px] rounded-[6px] px-2.5 text-[12px] font-semibold cursor-pointer",
              gstMode === "hotel-18" ? "bg-white text-[#171717] shadow-xs" : "text-[#525252]",
            )}
          >
            18% Hotel
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Quick Add Grid */}
        <div className="space-y-3 lg:col-span-5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#6B6B6B]">
            Quick Add Dish (Syncs with KDS 86)
          </p>
          <div className="grid grid-cols-2 gap-2">
            {menu.slice(0, 8).map((dish) => (
              <button
                key={dish.id}
                type="button"
                disabled={dish.soldOut}
                onClick={() => addQuickItem(dish.id)}
                className={cn(
                  "flex min-h-[54px] flex-col items-start justify-between rounded-[8px] border p-2.5 text-left transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50",
                  dish.soldOut
                    ? "border-[#B91C1C]/25 bg-[#FEE2E2]/40"
                    : "border-[#E5E2DC] bg-[#FAF9F7] hover:border-[#C94A16]",
                )}
              >
                <span className="text-[12px] font-semibold leading-tight text-[#171717]">
                  {dish.name}
                </span>
                <span className="flex w-full items-center justify-between font-mono text-[11px] text-[#525252] tabular-nums">
                  <span>{dish.soldOut ? "86 SOLD OUT" : formatInr(dish.fullPaise, { showDecimals: false })}</span>
                  {!dish.soldOut ? <Plus className="h-3.5 w-3.5 text-[#A93B0E]" aria-hidden="true" /> : null}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Active Bill + Discounts + Split */}
        <div className="rounded-[12px] border border-[#E5E2DC] bg-[#FAF9F7] p-4 space-y-4 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-heading text-[16px] font-bold text-[#171717]">
              {target === "WALK_IN" ? "Walk-In Parcel Bill" : `Table ${target.slice(1).padStart(2, "0")} Bill`}
            </h3>
            <span className="font-mono text-[11px] text-[#6B6B6B]">
              Service Charge: OFF (Default)
            </span>
          </div>

          {activeItems.length === 0 ? (
            <p className="rounded-[8px] border border-dashed border-[#C7C2B8] bg-white p-4 text-[13px] text-[#6B6B6B]">
              No items on this bill yet. Add dishes from the left grid.
            </p>
          ) : (
            <ul className="divide-y divide-[#E5E2DC] rounded-[8px] border border-[#E5E2DC] bg-white px-3">
              {activeItems.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-2 py-2.5 text-[13px]">
                  <div className="min-w-0">
                    <p className="font-semibold text-[#171717] truncate">
                      {item.quantity}× {item.name}
                    </p>
                    <p className="font-mono text-[11px] text-[#6B6B6B] tabular-nums">
                      {formatInr(item.unitPricePaise)} ea
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono font-semibold text-[#171717] tabular-nums">
                      {formatInr(item.unitPricePaise * item.quantity)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded text-[#6B6B6B] hover:bg-[#FEE2E2] hover:text-[#B91C1C] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {/* Discount row (>10% triggers simulated Manager PIN modal) */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[12px] font-semibold text-[#525252]">Discount:</span>
              {[0, 5, 10, 15].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => requestDiscount(pct)}
                  className={cn(
                    "inline-flex min-h-[34px] items-center gap-1 rounded-[6px] border px-2.5 font-mono text-[12px] font-semibold cursor-pointer",
                    discountPct === pct
                      ? "border-[#C94A16] bg-[#FFF3ED] text-[#A93B0E]"
                      : "border-[#E5E2DC] bg-white text-[#525252]",
                  )}
                >
                  {pct > 10 ? <Lock className="h-3 w-3" aria-hidden="true" /> : null}
                  {pct === 0 ? "None" : `${pct}%`}
                </button>
              ))}
            </div>
            {discountPct > 0 ? (
              <input
                type="text"
                value={discountReason}
                onChange={(e) => setDiscountReason(e.target.value)}
                aria-label="Discount reason code"
                placeholder="Reason code for audit log"
                className="min-h-[36px] w-full rounded-[6px] border border-[#E5E2DC] bg-white px-3 text-[12px] text-[#171717]"
              />
            ) : null}
          </div>

          {/* Totals in exact integer paise */}
          <dl className="space-y-1.5 rounded-[8px] border border-[#E5E2DC] bg-white p-3.5 text-[13px] tabular-nums">
            <div className="flex justify-between text-[#525252]">
              <dt>Gross Subtotal</dt>
              <dd className="font-mono">{formatInr(bill.grossSubtotalPaise)}</dd>
            </div>
            {bill.discountPaise > 0 ? (
              <div className="flex justify-between text-[#15803D]">
                <dt>Proportional Discount ({bill.discountPercent}%)</dt>
                <dd className="font-mono">-{formatInr(bill.discountPaise)}</dd>
              </div>
            ) : null}
            <div className="flex justify-between text-[#525252]">
              <dt>CGST ({gstMode === "standalone-5" ? "2.5%" : "9%"})</dt>
              <dd className="font-mono">{formatInr(bill.gst.cgstPaise)}</dd>
            </div>
            <div className="flex justify-between text-[#525252]">
              <dt>SGST ({gstMode === "standalone-5" ? "2.5%" : "9%"})</dt>
              <dd className="font-mono">{formatInr(bill.gst.sgstPaise)}</dd>
            </div>
            <div className="flex items-center justify-between text-[#525252]">
              <dt>
                <label htmlFor="pos-tip-toggle" className="flex cursor-pointer items-center gap-2">
                  <input
                    id="pos-tip-toggle"
                    type="checkbox"
                    checked={tipEnabled}
                    onChange={(e) => setTipEnabled(e.target.checked)}
                    className="h-4 w-4 accent-[#C94A16]"
                  />
                  <span>Optional Voluntary 10% Tip (post-tax)</span>
                </label>
              </dt>
              <dd className="font-mono">{formatInr(bill.tipPaise)}</dd>
            </div>
            <div className="flex justify-between border-t border-[#E5E2DC] pt-2 text-[16px] font-bold text-[#171717]">
              <dt>Grand Total</dt>
              <dd className="font-mono text-[#A93B0E]" data-testid="pos-grand-total">
                {formatInr(bill.grandTotalPaise)}
              </dd>
            </div>
          </dl>

          {/* Split bill selector */}
          <div className="space-y-2">
            <p className="text-[12px] font-semibold text-[#525252]">Split Bill &amp; Tender:</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {(
                [
                  { id: "single", label: "Single UPI", sub: formatInr(bill.grandTotalPaise, { showDecimals: false }) },
                  { id: "equal-2", label: "Equal 2-way", sub: `${formatInr(equal2[0] ?? 0, { showDecimals: false })} × 2` },
                  { id: "equal-3", label: "Equal 3-way", sub: `${formatInr(equal3[0] ?? 0, { showDecimals: false })} × 3` },
                  { id: "mixed", label: "UPI + Cash", sub: `${formatInr(mixedUpi, { showDecimals: false })} + ${formatInr(mixedCash, { showDecimals: false })}` },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSplitMode(opt.id)}
                  className={cn(
                    "min-h-[48px] rounded-[8px] border px-2 py-1.5 text-center transition-colors cursor-pointer tabular-nums",
                    splitMode === opt.id
                      ? "border-[#171717] bg-[#171717] text-white"
                      : "border-[#E5E2DC] bg-white text-[#171717] hover:bg-[#F3F1ED]",
                  )}
                >
                  <p className="text-[11px] font-bold">{opt.label}</p>
                  <p className={cn("font-mono text-[10px]", splitMode === opt.id ? "text-[#D4D4D8]" : "text-[#6B6B6B]")}>
                    {opt.sub}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {formError ? (
            <p role="alert" className="text-[13px] font-medium text-[#B91C1C]">
              {formError}
            </p>
          ) : null}

          <div className="flex flex-wrap gap-2">
            <Button variant="primary" size="md" className="flex-1" onClick={handleSettle}>
              <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Settle &amp; Preview 80mm Receipt</span>
            </Button>
            {lastReceipt ? (
              <Button variant="outline" size="md" onClick={() => setReceiptOpen(true)}>
                Last Receipt
              </Button>
            ) : null}
          </div>
        </div>
      </div>

      {/* Manager PIN Modal (>10% discount) */}
      <Modal
        open={pendingHighDiscount !== null}
        onOpenChange={(open) => {
          if (!open) setPendingHighDiscount(null);
        }}
        title="Manager PIN Required"
        description={`Discounts above 10% (${pendingHighDiscount ?? 0}%) require manager override. Sample demo PIN: 1234.`}
      >
        <form onSubmit={confirmManagerPin} className="space-y-4">
          <input
            type="password"
            inputMode="numeric"
            maxLength={4}
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder="Enter 4-digit PIN (1234)"
            aria-label="Manager PIN"
            className="min-h-[44px] w-full rounded-[8px] border border-[#C7C2B8] px-3.5 font-mono text-[16px] tracking-[0.2em]"
          />
          {pinError ? (
            <p role="alert" className="text-[13px] font-medium text-[#B91C1C]">
              {pinError}
            </p>
          ) : null}
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="md" onClick={() => setPendingHighDiscount(null)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md">
              Approve Discount
            </Button>
          </div>
        </form>
      </Modal>

      {/* 80mm Thermal Tax Invoice Preview */}
      <Modal
        open={receiptOpen && lastReceipt !== null}
        onOpenChange={setReceiptOpen}
        title="80mm Thermal Invoice Preview"
        description="Simulated tax invoice — updates Analytics live. Not a filed GST document."
      >
        {lastReceipt ? (
          <div
            data-testid="thermal-receipt"
            className="mx-auto max-w-[340px] rounded-[8px] border border-dashed border-[#171717]/40 bg-[#FAF9F7] p-5 font-mono text-[12px] leading-[18px] text-[#171717] tabular-nums space-y-3"
          >
            <div className="text-center border-b border-dashed border-[#C7C2B8] pb-2.5">
              <p className="font-bold text-[14px]">{DEMO_SAMPLE_OUTLET.name}</p>
              <p className="text-[10px] text-[#525252]">SAMPLE SIMULATION — NOT A TAX INVOICE</p>
              <p className="text-[11px]">GSTIN: {DEMO_SAMPLE_OUTLET.gstin}</p>
              <p className="text-[11px]">FSSAI: {DEMO_SAMPLE_OUTLET.fssai}</p>
            </div>
            <div className="flex justify-between text-[11px]">
              <span>Inv: {lastReceipt.invoiceNumber}</span>
              <span>{lastReceipt.tableLabel}</span>
            </div>
            <div className="border-y border-dashed border-[#C7C2B8] py-2 space-y-1">
              {lastReceipt.items.map((item) => (
                <div key={item.id} className="flex justify-between gap-2">
                  <span>{item.quantity}× {item.name}</span>
                  <span>{formatInr(item.unitPricePaise * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatInr(lastReceipt.grossSubtotalPaise)}</span>
              </div>
              {lastReceipt.discountPaise > 0 ? (
                <div className="flex justify-between">
                  <span>Discount ({lastReceipt.discountPercent}%)</span>
                  <span>-{formatInr(lastReceipt.discountPaise)}</span>
                </div>
              ) : null}
              <div className="flex justify-between">
                <span>CGST ({lastReceipt.gstMode === "standalone-5" ? "2.5%" : "9%"})</span>
                <span>{formatInr(lastReceipt.cgstPaise)}</span>
              </div>
              <div className="flex justify-between">
                <span>SGST ({lastReceipt.gstMode === "standalone-5" ? "2.5%" : "9%"})</span>
                <span>{formatInr(lastReceipt.sgstPaise)}</span>
              </div>
              {lastReceipt.tipPaise > 0 ? (
                <div className="flex justify-between">
                  <span>Voluntary Tip (post-tax)</span>
                  <span>{formatInr(lastReceipt.tipPaise)}</span>
                </div>
              ) : null}
              <div className="flex justify-between border-t border-dashed border-[#171717] pt-1.5 font-bold text-[14px]">
                <span>TOTAL</span>
                <span>{formatInr(lastReceipt.grandTotalPaise)}</span>
              </div>
            </div>
            <p className="text-[11px] text-[#525252] border-t border-dashed border-[#C7C2B8] pt-2">
              Paid via: {lastReceipt.splitLabel} · Voluntary service charge OFF.
            </p>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
