"use client";

import * as React from "react";
import { BellRing, Check, Copy, Receipt, Wifi } from "lucide-react";
import {
  ADDONS,
  DEMO_SAMPLE_OUTLET,
  EXCLUSIONS,
  type DemoMenuCategory,
  type DemoMenuItem,
} from "@/data/demo-seed";
import { formatInr } from "@/lib/money";
import { useDemoStore } from "@/components/demo/DemoStoreProvider";
import { DietaryMarker } from "@/components/ui/DietaryMarker";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/utils";

type QrSubTab = "menu" | "track";

export function QrOrderingSim() {
  const menu = useDemoStore((s) => s.menu);
  const qrOrders = useDemoStore((s) => s.qrOrders);
  const placeOrder = useDemoStore((s) => s.placeOrder);
  const triggerServiceCall = useDemoStore((s) => s.triggerServiceCall);

  const [subTab, setSubTab] = React.useState<QrSubTab>("menu");
  const [category, setCategory] = React.useState<"All" | DemoMenuCategory>("All");
  const [vegOnly, setVegOnly] = React.useState(false);
  const [jainOnly, setJainOnly] = React.useState(false);

  const [customDish, setCustomDish] = React.useState<DemoMenuItem | null>(null);
  const [portion, setPortion] = React.useState<"half" | "full">("full");
  const [spice, setSpice] = React.useState<"Mild" | "Medium" | "Spicy">("Medium");
  const [selectedExclusions, setSelectedExclusions] = React.useState<string[]>([]);
  const [selectedAddons, setSelectedAddons] = React.useState<string[]>([]);
  const [wifiOpen, setWifiOpen] = React.useState(false);
  const [copiedWifi, setCopiedWifi] = React.useState(false);
  const [lastCallText, setLastCallText] = React.useState<string | null>(null);

  const filtered = menu.filter((dish) => {
    if (category !== "All" && dish.category !== category) return false;
    if (vegOnly && dish.dietary !== "VEG") return false;
    if (jainOnly && !dish.isJain) return false;
    return true;
  });

  const openCustomise = (dish: DemoMenuItem) => {
    if (dish.soldOut) return;
    setCustomDish(dish);
    setPortion("full");
    setSpice(dish.spiceLevel === "Spicy" ? "Spicy" : dish.spiceLevel === "Mild" ? "Mild" : "Medium");
    setSelectedExclusions([]);
    setSelectedAddons([]);
  };

  const addonTotalPaise = selectedAddons.reduce((sum, id) => {
    return sum + (ADDONS.find((a) => a.id === id)?.pricePaise ?? 0);
  }, 0);

  const customBasePaise =
    customDish && portion === "half" && customDish.halfPaise !== undefined
      ? customDish.halfPaise
      : (customDish?.fullPaise ?? 0);

  const handlePlaceCustomOrder = () => {
    if (!customDish) return;
    const modifiers: string[] = [];
    if (customDish.halfPaise !== undefined) modifiers.push(portion.toUpperCase());
    if (spice !== "Mild") modifiers.push(spice.toUpperCase());
    for (const ex of selectedExclusions) {
      const label = EXCLUSIONS.find((e) => e.id === ex)?.label;
      if (label) modifiers.push(label.toUpperCase());
    }
    for (const ad of selectedAddons) {
      const label = ADDONS.find((a) => a.id === ad)?.label;
      if (label) modifiers.push(label.toUpperCase());
    }

    placeOrder({
      tableId: "T5",
      source: "QR",
      items: [
        {
          id: `qr-${customDish.id}-${Date.now()}`,
          dishId: customDish.id,
          name: customDish.name,
          station: customDish.station,
          unitPricePaise: customBasePaise + addonTotalPaise,
          quantity: 1,
          modifiers,
          allergenTag: customDish.allergens.includes("Nuts") ? "NUT ALLERGY" : undefined,
        },
      ],
    });
    setCustomDish(null);
    setSubTab("track");
  };

  const handleServiceCall = (type: "WATER" | "WAITER" | "BILL") => {
    triggerServiceCall("T5", type);
    setLastCallText(
      type === "WATER"
        ? "Water request sent to Rahul."
        : type === "BILL"
          ? "Bill request sent to counter."
          : "Waiter alert sent.",
    );
  };

  const copyWifi = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText(DEMO_SAMPLE_OUTLET.wifiCode)
        .then(() => setCopiedWifi(true))
        .catch(() => setCopiedWifi(false));
      return;
    }
    setCopiedWifi(true);
  };

  return (
    <div className="p-4 sm:p-5 flex justify-center">
      {/* 375px phone frame */}
      <div className="w-full max-w-[375px] overflow-hidden rounded-[24px] border-2 border-[#171717] bg-white shadow-sm">
        <div className="border-b border-[#E5E2DC] bg-[#171717] px-4 py-2.5 text-center text-white">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.04em] text-[#86EFAC]">
            TABLE 05 · Signed QR Verified · No Login Needed
          </p>
        </div>

        <div className="p-3.5 space-y-3">
          {/* Sub-tab switch */}
          <div className="grid grid-cols-2 gap-1.5 rounded-[10px] border border-[#E5E2DC] bg-[#F3F1ED] p-1">
            <button
              type="button"
              onClick={() => setSubTab("menu")}
              className={cn(
                "min-h-[38px] rounded-[7px] text-[12px] font-bold cursor-pointer",
                subTab === "menu" ? "bg-white text-[#171717]" : "text-[#525252]",
              )}
            >
              Browse Menu
            </button>
            <button
              type="button"
              onClick={() => setSubTab("track")}
              className={cn(
                "min-h-[38px] rounded-[7px] text-[12px] font-bold cursor-pointer",
                subTab === "track" ? "bg-white text-[#171717]" : "text-[#525252]",
              )}
            >
              Track Order ({qrOrders.length})
            </button>
          </div>

          {subTab === "menu" ? (
            <>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  aria-pressed={vegOnly}
                  onClick={() => setVegOnly((v) => !v)}
                  className={cn(
                    "min-h-[34px] rounded-full border px-2.5 text-[11px] font-semibold cursor-pointer",
                    vegOnly ? "border-[#15803D] bg-[#15803D] text-white" : "border-[#E5E2DC] text-[#525252]",
                  )}
                >
                  Pure Veg
                </button>
                <button
                  type="button"
                  aria-pressed={jainOnly}
                  onClick={() => setJainOnly((v) => !v)}
                  className={cn(
                    "min-h-[34px] rounded-full border px-2.5 text-[11px] font-semibold cursor-pointer",
                    jainOnly ? "border-[#15803D] bg-[#15803D] text-white" : "border-[#E5E2DC] text-[#525252]",
                  )}
                >
                  Jain
                </button>
                {(["All", "Starters", "Mains", "Breads", "Drinks"] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={cn(
                      "min-h-[34px] rounded-full border px-2.5 text-[11px] font-semibold cursor-pointer",
                      category === cat
                        ? "border-[#171717] bg-[#171717] text-white"
                        : "border-[#E5E2DC] text-[#525252]",
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="max-h-[340px] space-y-2 overflow-y-auto pr-1">
                {filtered.map((dish) => (
                  <div
                    key={dish.id}
                    data-testid={`qr-dish-${dish.id}`}
                    className={cn(
                      "rounded-[10px] border p-3 flex items-start justify-between gap-2",
                      dish.soldOut
                        ? "border-[#B91C1C]/25 bg-[#F3F1ED] opacity-70"
                        : "border-[#E5E2DC] bg-[#FAF9F7]",
                    )}
                  >
                    <div className="space-y-1 min-w-0">
                      <DietaryMarker type={dish.dietary} isJain={dish.isJain} size="sm" />
                      <p className="font-heading text-[13px] font-bold text-[#171717]">
                        {dish.name}
                      </p>
                      <p className="text-[11px] text-[#525252]">{dish.description}</p>
                      <p className="font-mono text-[11px] font-semibold text-[#171717] tabular-nums">
                        {dish.halfPaise
                          ? `Half ${formatInr(dish.halfPaise, { showDecimals: false })} · Full ${formatInr(dish.fullPaise, { showDecimals: false })}`
                          : formatInr(dish.fullPaise, { showDecimals: false })}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={dish.soldOut}
                      onClick={() => openCustomise(dish)}
                      className={cn(
                        "min-h-[36px] shrink-0 rounded-[8px] px-2.5 text-[11px] font-bold cursor-pointer disabled:cursor-not-allowed",
                        dish.soldOut
                          ? "border border-[#B91C1C]/30 bg-[#FEE2E2] text-[#7F1D1D]"
                          : "bg-[#C94A16] text-white hover:bg-[#A93B0E]",
                      )}
                    >
                      {dish.soldOut ? "Sold Out" : "Add"}
                    </button>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="space-y-3" data-testid="qr-order-tracker">
              {qrOrders.map((ord) => (
                <div
                  key={ord.id}
                  className="rounded-[10px] border border-[#E5E2DC] bg-[#FAF9F7] p-3 space-y-2"
                >
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-mono font-bold text-[#171717]">
                      {ord.id} ({ord.source})
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 font-mono text-[10px] font-bold",
                        ord.status === "READY"
                          ? "bg-[#DCFCE7] text-[#14532D]"
                          : ord.status === "COOKING"
                            ? "bg-[#FEF3C7] text-[#78350F]"
                            : "bg-[#DBEAFE] text-[#1E3A8A]",
                      )}
                    >
                      {ord.status.replace("_", " ")}
                    </span>
                  </div>
                  <p className="text-[12px] text-[#525252]">
                    {ord.items.map((i) => `${i.quantity}× ${i.name}`).join(", ")}
                  </p>
                  <div className="grid grid-cols-3 gap-1 pt-1 text-center font-mono text-[10px]">
                    <span className="rounded bg-[#171717] py-1 text-white">Ordered</span>
                    <span
                      className={cn(
                        "rounded py-1",
                        ord.status === "COOKING" || ord.status === "READY"
                          ? "bg-[#B45309] text-white"
                          : "bg-[#E5E2DC] text-[#525252]",
                      )}
                    >
                      Cooking
                    </span>
                    <span
                      className={cn(
                        "rounded py-1",
                        ord.status === "READY"
                          ? "bg-[#15803D] text-white"
                          : "bg-[#E5E2DC] text-[#525252]",
                      )}
                    >
                      Ready
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quick table assistance bar */}
          <div className="grid grid-cols-3 gap-1.5 border-t border-[#E5E2DC] pt-3">
            <button
              type="button"
              onClick={() => handleServiceCall("WATER")}
              className="flex min-h-[42px] items-center justify-center gap-1 rounded-[8px] border border-[#E5E2DC] bg-[#FAF9F7] text-[11px] font-semibold text-[#171717] cursor-pointer"
            >
              <BellRing className="h-3.5 w-3.5 text-[#C94A16]" aria-hidden="true" />
              <span>Water</span>
            </button>
            <button
              type="button"
              onClick={() => handleServiceCall("BILL")}
              className="flex min-h-[42px] items-center justify-center gap-1 rounded-[8px] border border-[#E5E2DC] bg-[#FAF9F7] text-[11px] font-semibold text-[#171717] cursor-pointer"
            >
              <Receipt className="h-3.5 w-3.5 text-[#171717]" aria-hidden="true" />
              <span>Call Bill</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setCopiedWifi(false);
                setWifiOpen(true);
              }}
              className="flex min-h-[42px] items-center justify-center gap-1 rounded-[8px] border border-[#E5E2DC] bg-[#FAF9F7] text-[11px] font-semibold text-[#171717] cursor-pointer"
            >
              <Wifi className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
              <span>Wi-Fi</span>
            </button>
          </div>

          {lastCallText ? (
            <p role="status" className="text-center font-mono text-[11px] font-semibold text-[#15803D]">
              {lastCallText}
            </p>
          ) : null}
        </div>
      </div>

      {/* Dish Customisation Sheet */}
      <Modal
        open={customDish !== null}
        onOpenChange={(open) => {
          if (!open) setCustomDish(null);
        }}
        title={customDish ? `Customize ${customDish.name}` : "Customize Dish"}
        description={
          customDish?.allergens.length
            ? `Allergens: ${customDish.allergens.join(" · ")}`
            : "No major listed allergens"
        }
      >
        {customDish ? (
          <div className="space-y-4">
            {customDish.halfPaise !== undefined ? (
              <div className="space-y-1.5">
                <p className="text-[13px] font-semibold text-[#171717]">Portion Size</p>
                <div className="grid grid-cols-2 gap-2">
                  {(["half", "full"] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPortion(p)}
                      className={cn(
                        "min-h-[44px] rounded-[8px] border text-[13px] font-semibold capitalize cursor-pointer tabular-nums",
                        portion === p
                          ? "border-[#C94A16] bg-[#FFF3ED] text-[#A93B0E]"
                          : "border-[#E5E2DC] text-[#525252]",
                      )}
                    >
                      {p} ({formatInr(p === "half" ? (customDish.halfPaise ?? customDish.fullPaise) : customDish.fullPaise, { showDecimals: false })})
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="space-y-1.5">
              <p className="text-[13px] font-semibold text-[#171717]">Spice Level</p>
              <div className="grid grid-cols-3 gap-2">
                {(["Mild", "Medium", "Spicy"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSpice(s)}
                    className={cn(
                      "min-h-[40px] rounded-[8px] border text-[12px] font-semibold cursor-pointer",
                      spice === s ? "border-[#171717] bg-[#171717] text-white" : "border-[#E5E2DC] text-[#525252]",
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-[13px] font-semibold text-[#171717]">Exclusions (₹0)</p>
              <div className="flex flex-wrap gap-2">
                {EXCLUSIONS.map((ex) => {
                  const active = selectedExclusions.includes(ex.id);
                  return (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() =>
                        setSelectedExclusions((prev) =>
                          prev.includes(ex.id) ? prev.filter((x) => x !== ex.id) : [...prev, ex.id],
                        )
                      }
                      className={cn(
                        "min-h-[38px] rounded-full border px-3 text-[12px] font-semibold cursor-pointer",
                        active ? "border-[#171717] bg-[#171717] text-white" : "border-[#E5E2DC] text-[#525252]",
                      )}
                    >
                      {ex.label} (₹0)
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-[13px] font-semibold text-[#171717]">Add-ons</p>
              <div className="flex flex-wrap gap-2">
                {ADDONS.map((ad) => {
                  const active = selectedAddons.includes(ad.id);
                  return (
                    <button
                      key={ad.id}
                      type="button"
                      onClick={() =>
                        setSelectedAddons((prev) =>
                          prev.includes(ad.id) ? prev.filter((x) => x !== ad.id) : [...prev, ad.id],
                        )
                      }
                      className={cn(
                        "min-h-[38px] rounded-full border px-3 text-[12px] font-semibold cursor-pointer tabular-nums",
                        active ? "border-[#C94A16] bg-[#FFF3ED] text-[#A93B0E]" : "border-[#E5E2DC] text-[#525252]",
                      )}
                    >
                      {ad.label} (+{formatInr(ad.pricePaise, { showDecimals: false })})
                    </button>
                  );
                })}
              </div>
            </div>

            <Button
              variant="primary"
              size="lg"
              className="w-full tabular-nums"
              onClick={handlePlaceCustomOrder}
            >
              Place Order · {formatInr(customBasePaise + addonTotalPaise)}
            </Button>
          </div>
        ) : null}
      </Modal>

      {/* Guest Wi-Fi Modal */}
      <Modal
        open={wifiOpen}
        onOpenChange={setWifiOpen}
        title="Guest Wi-Fi (Sample)"
        description="Handy inside basements and indoor dining rooms."
      >
        <div className="space-y-4 text-[14px]">
          <div className="rounded-[10px] border border-[#E5E2DC] bg-[#FAF9F7] p-4 font-mono space-y-1">
            <p>Network: <strong>{DEMO_SAMPLE_OUTLET.wifiSsid}</strong></p>
            <p>Password: <strong>{DEMO_SAMPLE_OUTLET.wifiCode}</strong></p>
          </div>
          <Button variant="primary" size="md" className="w-full" onClick={copyWifi}>
            {copiedWifi ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Copied Sample Password</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Password</span>
              </>
            )}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
