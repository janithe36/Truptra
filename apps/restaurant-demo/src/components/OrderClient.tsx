"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import config, { buildWhatsAppHref } from "@/config/restaurant-config";
import { calculateOrderTotals, formatInr } from "@/lib/money";
import { getCartSubtotalPaise, useCartStore } from "@/store/cart";
import { VegMarker } from "./VegMarker";
import { cn } from "@/lib/utils";

type FulfillmentMode = "pickup" | "delivery";

export function OrderClient() {
  const items = useCartStore((s) => s.items);
  const updateQty = useCartStore((s) => s.updateQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);

  const [mode, setMode] = React.useState<FulfillmentMode>("pickup");
  const [pincode, setPincode] = React.useState("411001");
  const [customerName, setCustomerName] = React.useState("");
  const [customerPhone, setCustomerPhone] = React.useState("");
  const [address, setAddress] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [demoRef, setDemoRef] = React.useState<string | null>(null);

  const subtotal = getCartSubtotalPaise(items);
  const totals = calculateOrderTotals(subtotal);
  const minDeliveryPaise = config.delivery.minOrderPaise;
  const pincodeEligible = config.delivery.samplePincodes.includes(pincode.trim());
  const meetsMinOrder = mode === "pickup" || subtotal >= minDeliveryPaise;

  function handleSimulateOrder(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (items.length === 0) {
      setError("Please add at least one dish from the menu first.");
      return;
    }
    if (mode === "delivery" && !pincodeEligible) {
      setError("Sample pincode is outside the 5 km demo radius. Try 411001, 226028, or 560001.");
      return;
    }
    if (mode === "delivery" && !meetsMinOrder) {
      setError(`Minimum order for local delivery is ${formatInr(minDeliveryPaise)}.`);
      return;
    }
    if (customerName.trim().length < 2) {
      setError("Enter a sample name (at least 2 characters).");
      return;
    }
    if (!/^\d{10}$/.test(customerPhone.trim())) {
      setError("Enter a valid 10-digit sample mobile number.");
      return;
    }
    if (mode === "delivery" && address.trim().length < 8) {
      setError("Enter a short sample delivery address.");
      return;
    }

    const ref = `DEMO-ORD-${String(1000 + (subtotal % 8999))}`;
    setDemoRef(ref);
    clearCart();
  }

  if (demoRef) {
    return (
      <div className="mx-auto max-w-[600px] rounded-[20px] border border-[#15803D]/35 bg-white p-8 text-center space-y-4">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#15803D]" aria-hidden="true" />
        <p className="font-mono text-[12px] font-bold uppercase tracking-[0.05em] text-[#95340F]">
          Demo Simulation Confirmed · No Real Order Placed
        </p>
        <h2 className="font-heading text-[26px] font-extrabold text-[#1C1917]">
          Reference: {demoRef}
        </h2>
        <p className="text-[14px] leading-[22px] text-[#57534E]">
          No food is being cooked and no payment was charged. This demonstrates how direct commission-free checkout feels for a real restaurant using {config.poweredBy.label}.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/menu"
            onClick={() => setDemoRef(null)}
            className="inline-flex min-h-[44px] items-center rounded-[10px] bg-[#B84214] px-5 text-[14px] font-bold text-white"
          >
            Back to Menu
          </Link>
          <a
            href={config.poweredBy.saasUrl}
            className="inline-flex min-h-[44px] items-center rounded-[10px] border border-[#E8DDD0] px-5 text-[14px] font-semibold text-[#1C1917]"
          >
            Learn About {config.poweredBy.label}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="space-y-5 lg:col-span-7">
        <div className="flex gap-2 rounded-[12px] border border-[#E8DDD0] bg-white p-1.5">
          {(["pickup", "delivery"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={cn(
                "flex-1 min-h-[44px] rounded-[8px] text-[14px] font-bold capitalize transition-colors cursor-pointer",
                mode === m
                  ? "bg-[#B84214] text-white"
                  : "text-[#57534E] hover:bg-[#F7F1E8]",
              )}
            >
              {m === "pickup" ? "Pickup (Pay at Counter)" : "Local Delivery (COD)"}
            </button>
          ))}
        </div>

        <div className="rounded-[16px] border border-[#E8DDD0] bg-white p-5 space-y-4">
          <h2 className="font-heading text-[18px] font-bold text-[#1C1917]">
            Your Bag ({items.reduce((a, b) => a + b.quantity, 0)} items)
          </h2>

          {items.length === 0 ? (
            <div className="py-10 text-center space-y-3">
              <ShoppingBag className="mx-auto h-10 w-10 text-[#B84214]/40" aria-hidden="true" />
              <p className="text-[14px] text-[#57534E]">
                Add dishes from our sample menu to test direct checkout with 5% GST math.
              </p>
              <Link
                href="/menu"
                className="inline-flex min-h-[44px] items-center rounded-[10px] bg-[#B84214] px-5 text-[14px] font-bold text-white"
              >
                Browse Sample Menu
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#E8DDD0]">
              {items.map((item) => (
                <li key={item.key} className="flex items-center justify-between gap-3 py-3">
                  <div className="space-y-1 min-w-0">
                    <VegMarker dietary={item.dietary} isJain={item.isJain} />
                    <p className="font-heading text-[15px] font-bold text-[#1C1917] truncate">
                      {item.name}
                    </p>
                    <p className="text-[12px] capitalize text-[#57534E] tabular-nums">
                      {item.size} · {formatInr(item.unitPricePaise)} each
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="inline-flex items-center rounded-[8px] border border-[#E8DDD0]">
                      <button
                        type="button"
                        onClick={() => updateQty(item.key, -1)}
                        aria-label={`Decrease ${item.name}`}
                        className="inline-flex h-9 w-9 items-center justify-center cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-6 text-center font-mono text-[13px] font-bold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.key, 1)}
                        aria-label={`Increase ${item.name}`}
                        className="inline-flex h-9 w-9 items-center justify-center cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      aria-label={`Remove ${item.name}`}
                      className="inline-flex h-9 w-9 items-center justify-center text-[#78716C] hover:text-[#991B1B] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <form
        onSubmit={handleSimulateOrder}
        className="rounded-[16px] border border-[#E8DDD0] bg-white p-6 space-y-4 lg:col-span-5 h-fit"
      >
        <h2 className="font-heading text-[18px] font-bold text-[#1C1917]">
          Demo Checkout Details
        </h2>

        {mode === "delivery" ? (
          <div className="space-y-1.5">
            <label htmlFor="ord-pin" className="text-[13px] font-semibold text-[#1C1917]">
              Delivery Pincode (5 km sample check)
            </label>
            <input
              id="ord-pin"
              value={pincode}
              onChange={(e) => setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              className="min-h-[44px] w-full rounded-[8px] border border-[#E8DDD0] px-3 font-mono text-[14px]"
              placeholder="411001"
            />
            <p className={cn("text-[12px]", pincodeEligible ? "text-[#15803D]" : "text-[#991B1B]")}>
              {pincodeEligible
                ? "Eligible inside demo radius (try 411001, 226028, 560001)."
                : "Outside sample radius — try 411001, 226028, or 560001."}
            </p>
          </div>
        ) : null}

        <div className="space-y-1.5">
          <label htmlFor="ord-name" className="text-[13px] font-semibold text-[#1C1917]">
            Sample Name
          </label>
          <input
            id="ord-name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="e.g. Priya Sharma"
            className="min-h-[44px] w-full rounded-[8px] border border-[#E8DDD0] px-3 text-[14px]"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="ord-phone" className="text-[13px] font-semibold text-[#1C1917]">
            Sample Mobile (+91)
          </label>
          <input
            id="ord-phone"
            inputMode="numeric"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
            placeholder="9876543210"
            className="min-h-[44px] w-full rounded-[8px] border border-[#E8DDD0] px-3 font-mono text-[14px]"
          />
        </div>

        {mode === "delivery" ? (
          <div className="space-y-1.5">
            <label htmlFor="ord-addr" className="text-[13px] font-semibold text-[#1C1917]">
              Sample Delivery Address
            </label>
            <textarea
              id="ord-addr"
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Sample flat/lane address only"
              className="w-full rounded-[8px] border border-[#E8DDD0] p-3 text-[14px]"
            />
          </div>
        ) : null}

        <dl className="space-y-2 rounded-[12px] border border-[#E8DDD0] bg-[#FFFBF5] p-4 text-[14px] tabular-nums">
          <div className="flex justify-between text-[#57534E]">
            <dt>Subtotal</dt>
            <dd>{formatInr(totals.subtotalPaise, true)}</dd>
          </div>
          <div className="flex justify-between text-[#57534E]">
            <dt>CGST (2.5%)</dt>
            <dd>{formatInr(totals.cgstPaise, true)}</dd>
          </div>
          <div className="flex justify-between text-[#57534E]">
            <dt>SGST (2.5%)</dt>
            <dd>{formatInr(totals.sgstPaise, true)}</dd>
          </div>
          <div className="flex justify-between border-t border-[#E8DDD0] pt-2 font-bold text-[#1C1917]">
            <dt>Total ({mode === "pickup" ? "Pay at Counter" : "Cash on Delivery"})</dt>
            <dd>{formatInr(totals.grandTotalPaise, true)}</dd>
          </div>
        </dl>

        {error ? (
          <p role="alert" className="rounded-[8px] border border-[#B91C1C]/30 bg-[#FEE2E2] px-3 py-2 text-[13px] font-medium text-[#7F1D1D]">
            {error}
          </p>
        ) : null}

        <p className="text-[12px] leading-[17px] text-[#57534E]">
          {config.delivery.paymentDisclosure}
        </p>

        {(() => {
          const waHref =
            items.length > 0
              ? buildWhatsAppHref(
                  `Hi ${config.name}, I'd like to place a ${mode} order (${items.map((i) => `${i.quantity}x ${i.name} (${i.size})`).join(", ")}). Estimated total: ${formatInr(totals.grandTotalPaise, true)}.`,
                )
              : null;
          return waHref ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] w-full items-center justify-center rounded-[10px] border-2 border-[#15803D] bg-[#DCFCE7] text-[14px] font-bold text-[#14532D] hover:bg-[#BBF7D0]"
            >
              Send Order via WhatsApp
            </a>
          ) : null;
        })()}

        <button
          type="submit"
          className="min-h-[48px] w-full rounded-[10px] bg-[#B84214] text-[15px] font-bold text-white hover:bg-[#95340F] cursor-pointer"
        >
          Simulate {mode === "pickup" ? "Pickup Order" : "COD Order"} (Demo Only)
        </button>
      </form>
    </div>
  );
}
