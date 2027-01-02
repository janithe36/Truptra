"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";
import { MENU_CATEGORIES, SAMPLE_MENU_DISHES, type MenuCategory } from "@/data/menu";
import { formatInr } from "@/lib/money";
import { VegMarker } from "./VegMarker";
import { cn } from "@/lib/utils";

export function DishShowcaseSection() {
  const [cat, setCat] = React.useState<"All" | MenuCategory>("All");

  const visible =
    cat === "All"
      ? []
      : SAMPLE_MENU_DISHES.filter((d) => d.category === cat).slice(0, 6);

  return (
    <section className="w-full bg-[#F7EEDB] py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1200px] px-4 md:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#B84214]">
            32 Dishes · 9 Categories · Sample Menu
          </p>
          <h2 className="font-heading text-[30px] font-black uppercase leading-[34px] tracking-[-0.02em] text-[#1C1917] sm:text-[42px] sm:leading-[46px]">
            All kinds of dishes. All pure veg.
          </h2>
          <p className="text-[14px] font-semibold text-[#B84214]">
            हर मूड के लिए गरमा-गरम, शुद्ध शाकाहारी स्वाद
          </p>
        </div>

        {/* 2-Row Centered Category Pill Bar */}
        <div className="mx-auto flex max-w-[880px] flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setCat("All")}
            className={cn(
              "min-h-[36px] rounded-full border-2 border-[#1C1917] px-4 text-[12px] font-extrabold uppercase tracking-[0.03em] transition-transform hover:-translate-y-0.5 cursor-pointer",
              cat === "All"
                ? "bg-[#1C1917] text-[#F5B841]"
                : "bg-[#FFFBF2] text-[#1C1917]",
            )}
          >
            All
          </button>
          {MENU_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={cn(
                "min-h-[36px] inline-flex items-center gap-1.5 rounded-full border-2 border-[#1C1917] px-3.5 text-[12px] font-bold transition-transform hover:-translate-y-0.5 cursor-pointer",
                cat === c.id
                  ? "bg-[#EA580C] text-white"
                  : "bg-[#FFFBF2] text-[#1C1917]",
              )}
            >
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  cat === c.id ? "bg-[#FEF08A]" : "bg-[#15803D]",
                )}
                aria-hidden="true"
              />
              <span>{c.label}</span>
            </button>
          ))}
        </div>

        {/* Default "All" Spotlight: Exact 2-card side-by-side layout matching reference */}
        {cat === "All" ? (
          <div className="mx-auto grid max-w-[740px] grid-cols-1 gap-6 sm:grid-cols-2">
            <Link
              href="/menu"
              className="group flex flex-col overflow-hidden rounded-[18px] border-2 border-[#1C1917] bg-[#FFFBF2] retro-shadow transition-transform hover:-translate-y-1"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-[#1C1917] bg-[#EFE4CC]">
                <Image
                  src="/images/thali-spread.jpg"
                  alt="Signature Zaika pure-veg thali spread (representative sample photo)"
                  width={800}
                  height={500}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col gap-1.5 p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading text-[18px] font-black uppercase text-[#1C1917]">
                    Signature Thali
                  </h3>
                  <VegMarker label="" />
                </div>
                <p className="font-mono text-[12px] font-bold text-[#B84214] tabular-nums">
                  From ₹280 · 5% GST extra
                </p>
                <p className="text-[13px] leading-[19px] text-[#57534E]">
                  Paneer makhani, slow-simmered dal makhani, seasonal sabzi, breads, jeera rice &amp; sweet finish.
                </p>
              </div>
            </Link>

            <Link
              href="/menu"
              className="group flex flex-col overflow-hidden rounded-[18px] border-2 border-[#1C1917] bg-[#FFFBF2] retro-shadow transition-transform hover:-translate-y-1"
            >
              <div className="bg-sunburst-red flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 border-b-2 border-[#1C1917] p-6 text-center text-white">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#1C1917] bg-[#F5B841] text-[#1C1917] retro-shadow-sm transition-transform duration-300 group-hover:scale-105">
                  <Flame className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="font-heading text-[18px] font-black uppercase tracking-[0.04em] retro-display-shadow">
                  Live Tandoor
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-1.5 p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading text-[18px] font-black uppercase text-[#1C1917]">
                    Tandoor &amp; Starters
                  </h3>
                  <VegMarker label="" />
                </div>
                <p className="font-mono text-[12px] font-bold text-[#B84214] tabular-nums">
                  From ₹180 · Jain options
                </p>
                <p className="text-[13px] leading-[19px] text-[#57534E]">
                  Smoky angaara paneer tikka, crisp hara bhara kebabs, malai soya chaap &amp; Indo-Chinese snacks.
                </p>
              </div>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((dish) => (
              <article
                key={dish.id}
                className="group flex flex-col overflow-hidden rounded-[18px] border-2 border-[#1C1917] bg-[#FFFBF2] retro-shadow transition-transform hover:-translate-y-1"
              >
                {dish.image ? (
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b-2 border-[#1C1917] bg-[#EFE4CC]">
                    <Image
                      src={dish.image}
                      alt={`Representative sample dish: ${dish.name}`}
                      width={800}
                      height={600}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center border-b-2 border-[#1C1917] bg-sunburst-red p-6 text-center">
                    <span className="font-heading text-[22px] font-black uppercase text-white retro-display-shadow">
                      {dish.category}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col gap-2 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <VegMarker
                      dietary={dish.dietary}
                      isJain={dish.isJain}
                      label={dish.dietary === "VEG" ? "Pure Veg" : dish.dietary === "EGG" ? "Egg" : "Non-Veg"}
                    />
                    {dish.soldOut ? (
                      <span className="rounded-full border border-[#991B1B] bg-[#FEE2E2] px-2 py-0.5 font-mono text-[10px] font-bold text-[#7F1D1D]">
                        86 SOLD OUT
                      </span>
                    ) : (
                      <span className="font-mono text-[10px] font-bold uppercase text-[#57534E]">
                        {dish.spiceLevel}
                      </span>
                    )}
                  </div>
                  <h3 className="font-heading text-[18px] font-black uppercase tracking-[-0.01em] text-[#1C1917]">
                    {dish.name}
                  </h3>
                  <p className="flex-1 text-[13px] leading-[19px] text-[#57534E]">
                    {dish.description}
                  </p>
                  <div className="flex items-center justify-between border-t border-[#1C1917]/15 pt-3 tabular-nums">
                    <span className="font-mono text-[13px] font-bold text-[#1C1917]">
                      {dish.halfPaise
                        ? `H ${formatInr(dish.halfPaise)} · F ${formatInr(dish.fullPaise)}`
                        : formatInr(dish.fullPaise)}
                    </span>
                    <Link
                      href="/menu"
                      className="text-[12px] font-black uppercase text-[#EA580C] hover:underline"
                    >
                      Order →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="pt-2 text-center">
          <Link
            href="/menu"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border-2 border-[#1C1917] bg-[#EA580C] px-7 text-[13px] font-extrabold uppercase tracking-[0.04em] text-white retro-shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <span>Full Menu</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
