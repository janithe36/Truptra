"use client";

import * as React from "react";
import Image from "next/image";
import { Search, Plus, ShoppingBag } from "lucide-react";
import {
  MENU_CATEGORIES,
  SAMPLE_MENU_DISHES,
  type MenuCategory,
  type MenuDish,
} from "@/data/menu";
import { formatInr } from "@/lib/money";
import { getCartCount, useCartStore, type PortionSize } from "@/store/cart";
import { VegMarker } from "./VegMarker";
import { cn } from "@/lib/utils";

export function MenuBrowserClient() {
  const [selectedCategory, setSelectedCategory] = React.useState<"All" | MenuCategory>("All");
  const [query, setQuery] = React.useState("");
  const [jainOnly, setJainOnly] = React.useState(false);
  const [sizePick, setSizePick] = React.useState<Record<string, PortionSize>>({});

  const addItem = useCartStore((s) => s.addItem);
  const setDrawerOpen = useCartStore((s) => s.setDrawerOpen);
  const items = useCartStore((s) => s.items);
  const cartCount = getCartCount(items);

  const filtered = SAMPLE_MENU_DISHES.filter((dish) => {
    if (selectedCategory !== "All" && dish.category !== selectedCategory) return false;
    if (jainOnly && !dish.isJain) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return (
        dish.name.toLowerCase().includes(q) ||
        dish.description.toLowerCase().includes(q) ||
        dish.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const getPortion = (dish: MenuDish): PortionSize =>
    sizePick[dish.id] ?? (dish.halfPaise !== undefined ? "full" : "full");

  return (
    <div className="space-y-6">
      {/* Search + Jain filter bar */}
      <div className="flex flex-col gap-3 rounded-[16px] border border-[#E8DDD0] bg-white p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search paneer, dal, biryani, naan, chai..."
            aria-label="Search menu dishes"
            className="min-h-[44px] w-full rounded-[10px] border border-[#E8DDD0] bg-[#FFFBF5] pl-10 pr-4 text-[14px] text-[#1C1917] placeholder:text-[#78716C]"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex min-h-[44px] items-center rounded-[10px] border border-[#15803D]/30 bg-[#DCFCE7] px-3.5 text-[13px] font-semibold text-[#14532D]">
            100% Pure Veg Menu
          </span>
          <button
            type="button"
            aria-pressed={jainOnly}
            onClick={() => setJainOnly((v) => !v)}
            className={cn(
              "min-h-[44px] rounded-[10px] border px-4 text-[13px] font-semibold transition-colors cursor-pointer",
              jainOnly
                ? "border-[#15803D] bg-[#15803D] text-white"
                : "border-[#E8DDD0] bg-white text-[#1C1917] hover:bg-[#F7F1E8]",
            )}
          >
            {jainOnly ? "Jain Only: ON" : "Filter: Jain Only"}
          </button>
          {cartCount > 0 ? (
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#B84214] px-4 text-[13px] font-bold text-white cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>View Bag ({cartCount})</span>
            </button>
          ) : null}
        </div>
      </div>

      {/* Sticky Category Pills */}
      <div className="no-scrollbar sticky top-[64px] z-20 -mx-4 flex gap-2 overflow-x-auto border-y border-[#E8DDD0] bg-[#FFFBF5]/95 px-4 py-3 backdrop-blur-md md:mx-0 md:rounded-[12px] md:border">
        <button
          type="button"
          onClick={() => setSelectedCategory("All")}
          className={cn(
            "min-h-[40px] shrink-0 rounded-full border px-4 text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap",
            selectedCategory === "All"
              ? "border-[#1C1917] bg-[#1C1917] text-white"
              : "border-[#E8DDD0] bg-white text-[#57534E] hover:text-[#1C1917]",
          )}
        >
          All ({SAMPLE_MENU_DISHES.length})
        </button>
        {MENU_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id)}
            className={cn(
              "min-h-[40px] shrink-0 rounded-full border px-4 text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap",
              selectedCategory === cat.id
                ? "border-[#B84214] bg-[#B84214] text-white"
                : "border-[#E8DDD0] bg-white text-[#57534E] hover:text-[#1C1917]",
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Dish Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-[16px] border border-[#E8DDD0] bg-white p-10 text-center space-y-2">
          <p className="font-heading text-[18px] font-bold text-[#1C1917]">
            No matching dishes found
          </p>
          <p className="text-[14px] text-[#57534E]">
            Try clearing your search or toggling off the Jain filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filtered.map((dish) => {
            const chosen = getPortion(dish);
            const activePrice =
              chosen === "half" && dish.halfPaise !== undefined
                ? dish.halfPaise
                : dish.fullPaise;

            return (
              <article
                key={dish.id}
                className={cn(
                  "flex gap-4 rounded-[16px] border p-4 transition-colors",
                  dish.soldOut
                    ? "border-[#E8DDD0] bg-[#F5F5F4] opacity-75"
                    : "border-[#E8DDD0] bg-white",
                )}
              >
                {dish.image ? (
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[12px] bg-[#F7F1E8] sm:h-28 sm:w-28">
                    <Image
                      src={dish.image}
                      alt={`Sample dish: ${dish.name}`}
                      width={240}
                      height={240}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : null}

                <div className="flex flex-1 flex-col justify-between gap-2 min-w-0">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <VegMarker dietary={dish.dietary} isJain={dish.isJain} />
                      {dish.soldOut ? (
                        <span className="rounded-full border border-[#B91C1C]/30 bg-[#FEE2E2] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#7F1D1D]">
                          86 · SOLD OUT TODAY
                        </span>
                      ) : (
                        <span className="font-mono text-[11px] text-[#78716C]">
                          {dish.category}
                        </span>
                      )}
                    </div>
                    <h2 className="font-heading text-[16px] font-bold leading-[22px] text-[#1C1917]">
                      {dish.name}
                    </h2>
                    <p className="text-[13px] leading-[19px] text-[#57534E]">
                      {dish.description}
                    </p>
                    {dish.allergens.length > 0 ? (
                      <p className="text-[11px] text-[#78716C]">
                        Allergens: {dish.allergens.join(" · ")}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E8DDD0]">
                    <div className="flex items-center gap-1.5 tabular-nums">
                      {dish.halfPaise !== undefined ? (
                        <>
                          <button
                            type="button"
                            disabled={dish.soldOut}
                            onClick={() =>
                              setSizePick((prev) => ({ ...prev, [dish.id]: "half" }))
                            }
                            className={cn(
                              "min-h-[34px] rounded-[8px] border px-2.5 text-[12px] font-semibold cursor-pointer disabled:cursor-not-allowed",
                              chosen === "half"
                                ? "border-[#B84214] bg-[#FFF0E6] text-[#95340F]"
                                : "border-[#E8DDD0] bg-white text-[#57534E]",
                            )}
                          >
                            Half {formatInr(dish.halfPaise)}
                          </button>
                          <button
                            type="button"
                            disabled={dish.soldOut}
                            onClick={() =>
                              setSizePick((prev) => ({ ...prev, [dish.id]: "full" }))
                            }
                            className={cn(
                              "min-h-[34px] rounded-[8px] border px-2.5 text-[12px] font-semibold cursor-pointer disabled:cursor-not-allowed",
                              chosen === "full"
                                ? "border-[#B84214] bg-[#FFF0E6] text-[#95340F]"
                                : "border-[#E8DDD0] bg-white text-[#57534E]",
                            )}
                          >
                            Full {formatInr(dish.fullPaise)}
                          </button>
                        </>
                      ) : (
                        <span className="font-mono text-[14px] font-bold text-[#1C1917]">
                          {formatInr(dish.fullPaise)}
                        </span>
                      )}
                    </div>

                    {dish.soldOut ? (
                      <span className="text-[12px] font-semibold text-[#7F1D1D]">
                        Unavailable
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          addItem(dish, chosen);
                          setDrawerOpen(true);
                        }}
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-[8px] bg-[#B84214] px-3 text-[12px] font-bold text-white hover:bg-[#95340F] cursor-pointer tabular-nums"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add {formatInr(activePrice)}</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
