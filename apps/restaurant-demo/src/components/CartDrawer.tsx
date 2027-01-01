"use client";

import Link from "next/link";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { calculateOrderTotals, formatInr } from "@/lib/money";
import { getCartSubtotalPaise, useCartStore } from "@/store/cart";
import { VegMarker } from "./VegMarker";

export function CartDrawer() {
  const open = useCartStore((s) => s.drawerOpen);
  const setOpen = useCartStore((s) => s.setDrawerOpen);
  const items = useCartStore((s) => s.items);
  const updateQty = useCartStore((s) => s.updateQty);
  const removeItem = useCartStore((s) => s.removeItem);

  const subtotal = getCartSubtotalPaise(items);
  const totals = calculateOrderTotals(subtotal);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px]" />
        <DialogPrimitive.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[400px] flex-col border-l border-[#E8DDD0] bg-[#FFFBF5] shadow-xl focus:outline-none">
          <div className="flex items-center justify-between border-b border-[#E8DDD0] bg-white px-5 py-4">
            <div className="space-y-0.5">
              <DialogPrimitive.Title className="font-heading text-[18px] font-bold text-[#1C1917]">
                Your Demo Order Bag
              </DialogPrimitive.Title>
              <DialogPrimitive.Description className="text-[12px] text-[#57534E]">
                Fictional sample order — zero real charge or delivery.
              </DialogPrimitive.Description>
            </div>
            <DialogPrimitive.Close
              aria-label="Close order bag"
              className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[8px] border border-[#E8DDD0] bg-[#F7F1E8] text-[#1C1917] cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </DialogPrimitive.Close>
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center gap-3 text-center py-12">
                <ShoppingBag className="h-10 w-10 text-[#B84214]/45" aria-hidden="true" />
                <p className="font-heading text-[17px] font-semibold text-[#1C1917]">
                  Your bag is empty
                </p>
                <p className="max-w-[26ch] text-[14px] text-[#57534E]">
                  Add a thali, paneer handi, or mango lassi from our sample menu.
                </p>
                <Link
                  href="/menu"
                  onClick={() => setOpen(false)}
                  className="mt-2 inline-flex min-h-[44px] items-center rounded-[10px] bg-[#B84214] px-5 text-[14px] font-semibold text-white hover:bg-[#95340F]"
                >
                  Browse Full Menu
                </Link>
              </div>
            ) : (
              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item.key}
                    className="rounded-[12px] border border-[#E8DDD0] bg-white p-3.5 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1">
                        <VegMarker dietary={item.dietary} isJain={item.isJain} />
                        <p className="font-heading text-[14px] font-bold text-[#1C1917]">
                          {item.name}
                        </p>
                        <p className="text-[12px] capitalize text-[#57534E] tabular-nums">
                          {item.size} · {formatInr(item.unitPricePaise)} each
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-[#57534E] hover:bg-[#FEE2E2] hover:text-[#991B1B] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center rounded-[8px] border border-[#E8DDD0] bg-[#FFFBF5]">
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center text-[#1C1917] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-7 text-center font-mono text-[13px] font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center text-[#1C1917] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="font-mono text-[14px] font-semibold text-[#1C1917] tabular-nums">
                        {formatInr(item.unitPricePaise * item.quantity)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {items.length > 0 ? (
            <div className="border-t border-[#E8DDD0] bg-white p-5 space-y-3">
              <dl className="space-y-1.5 text-[13px] tabular-nums">
                <div className="flex justify-between text-[#57534E]">
                  <dt>Subtotal</dt>
                  <dd>{formatInr(totals.subtotalPaise, true)}</dd>
                </div>
                <div className="flex justify-between text-[#57534E]">
                  <dt>CGST (2.5%) + SGST (2.5%)</dt>
                  <dd>{formatInr(totals.totalTaxPaise, true)}</dd>
                </div>
                <div className="flex justify-between border-t border-[#E8DDD0] pt-2 text-[15px] font-bold text-[#1C1917]">
                  <dt>Sample Total</dt>
                  <dd>{formatInr(totals.grandTotalPaise, true)}</dd>
                </div>
              </dl>
              <Link
                href="/order"
                onClick={() => setOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center rounded-[10px] bg-[#B84214] text-[15px] font-semibold text-white hover:bg-[#95340F]"
              >
                Review Direct Order Simulation
              </Link>
            </div>
          ) : null}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
