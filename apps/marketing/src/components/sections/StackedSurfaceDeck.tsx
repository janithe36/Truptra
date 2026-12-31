"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BarChart3,
  Boxes,
  ChefHat,
  LayoutGrid,
  ReceiptIndianRupee,
  Smartphone,
} from "lucide-react";
import { cn, withBasePath } from "@/lib/utils";

type IconKey =
  | "smartphone"
  | "chef-hat"
  | "receipt"
  | "layout-grid"
  | "bar-chart"
  | "boxes";

const ICON_MAP: Record<IconKey, React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  smartphone: Smartphone,
  "chef-hat": ChefHat,
  receipt: ReceiptIndianRupee,
  "layout-grid": LayoutGrid,
  "bar-chart": BarChart3,
  boxes: Boxes,
};

export interface SurfacePosterItem {
  id: string;
  bg: string;
  text: string;
  sub: string;
  btnBg: string;
  iconBg: string;
  iconKey: IconKey;
  badge: string;
  title: string;
  hindi: string;
  summary: string;
  ctaHref: string;
  ctaLabel: string;
  moreHref: string;
  img: string;
  alt: string;
}

export interface StackedSurfaceDeckProps {
  items: readonly SurfacePosterItem[];
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

/**
 * Sticky sliding card-deck animation for the 6 bold surface poster cards.
 * As the user scrolls on desktop (>=768px), each card pins cleanly below the header
 * and the next card slides smoothly up over it with GPU compositor transform + scale depth.
 * Automatically degrades to a clean static stack on mobile and prefers-reduced-motion.
 */
export function StackedSurfaceDeck({ items }: StackedSurfaceDeckProps) {
  const wrapperRefs = React.useRef<Array<HTMLDivElement | null>>([]);
  const cardRefs = React.useRef<Array<HTMLElement | null>>([]);
  const veilRefs = React.useRef<Array<HTMLDivElement | null>>([]);
  const [enableStack, setEnableStack] = React.useState(false);

  React.useEffect(() => {
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopMq = window.matchMedia("(min-width: 768px)");

    const clearStyles = () => {
      cardRefs.current.forEach((el) => {
        if (!el) return;
        el.style.transform = "";
      });
      veilRefs.current.forEach((el) => {
        if (!el) return;
        el.style.opacity = "0";
      });
    };

    const syncMode = () => {
      const active = !reducedMq.matches && desktopMq.matches;
      setEnableStack(active);
      if (!active) clearStyles();
    };

    let rafId = 0;
    const updateDeck = () => {
      if (reducedMq.matches || !desktopMq.matches) return;

      const count = items.length;
      for (let i = 0; i < count; i++) {
        const card = cardRefs.current[i];
        const veil = veilRefs.current[i];
        if (!card) continue;

        const stickyTop = 86 + i * 14;
        // Calculate how far subsequent cards have slid over card[i]
        let covered = 0;
        for (let j = i + 1; j < count; j++) {
          const nextWrapper = wrapperRefs.current[j];
          if (!nextWrapper) continue;
          const nextRect = nextWrapper.getBoundingClientRect();
          const nextStickyTop = 86 + j * 14;
          const distance = nextRect.top - nextStickyTop;
          const slideSpan = Math.max(260, nextRect.height * 0.9);
          const progress = clamp01(1 - distance / slideSpan);
          if (progress > 0) covered += progress;
        }

        // Subtle scale + lift back as later cards slide over this card
        const depth = Math.min(covered, 3.2);
        const scale = 1 - depth * 0.028;
        const shiftY = -depth * 6;
        card.style.transform = `translate3d(0, ${shiftY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        if (veil) {
          veil.style.opacity = `${Math.min(depth * 0.09, 0.24).toFixed(3)}`;
        }

        // Unused stickyTop kept clear for reader clarity
        void stickyTop;
      }
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateDeck);
    };

    syncMode();
    updateDeck();

    reducedMq.addEventListener("change", syncMode);
    desktopMq.addEventListener("change", syncMode);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      reducedMq.removeEventListener("change", syncMode);
      desktopMq.removeEventListener("change", syncMode);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      clearStyles();
    };
  }, [items.length]);

  return (
    <div className="space-y-6 md:space-y-12 pb-2 md:pb-8">
      {items.map((poster, idx) => {
        const Icon = ICON_MAP[poster.iconKey];
        const stickyTopPx = 86 + idx * 14;

        return (
          <div
            key={poster.id}
            ref={(el) => {
              wrapperRefs.current[idx] = el;
            }}
            style={
              enableStack
                ? {
                    position: "sticky",
                    top: `${stickyTopPx}px`,
                    zIndex: idx + 1,
                  }
                : undefined
            }
            className="w-full"
          >
            <article
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              data-stack-card={idx}
              className={cn(
                "relative grid grid-cols-1 overflow-hidden rounded-[22px] border-[3px] border-[#171717] retro-shadow-lg md:grid-cols-12 origin-top will-change-transform transition-shadow duration-200",
                poster.bg,
                poster.text,
              )}
            >
              {/* Subtle depth dimming veil controlled smoothly via scroll */}
              <div
                ref={(el) => {
                  veilRefs.current[idx] = el;
                }}
                aria-hidden="true"
                style={{ opacity: 0 }}
                className="pointer-events-none absolute inset-0 z-20 bg-[#171717]"
              />

              <div className="relative z-10 flex flex-col justify-between gap-5 p-6 sm:p-8 md:col-span-6">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={cn(
                        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#171717] retro-shadow-sm",
                        poster.iconBg,
                      )}
                    >
                      <Icon className="h-4 w-4" aria-hidden={true} />
                    </span>
                    <span className="inline-flex items-center rounded-full border border-current/40 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.04em]">
                      {poster.badge}
                    </span>
                  </div>
                  <h3 className="font-heading text-[26px] font-black uppercase leading-[29px] sm:text-[32px] sm:leading-[35px]">
                    {poster.title}
                  </h3>
                  <p className={cn("text-[14px] font-bold", poster.sub)}>
                    {poster.hindi}
                  </p>
                  <p className="text-[14px] leading-[21px] opacity-95">
                    {poster.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <Link
                    href={poster.ctaHref}
                    className={cn(
                      "inline-flex min-h-[42px] items-center rounded-full border-2 border-[#171717] px-5 text-[12px] font-black uppercase tracking-[0.03em] retro-shadow-sm transition-transform hover:-translate-y-0.5",
                      poster.btnBg,
                    )}
                  >
                    {poster.ctaLabel}
                  </Link>
                  <Link
                    href={poster.moreHref}
                    className="inline-flex min-h-[42px] items-center rounded-full border-2 border-current px-5 text-[12px] font-bold uppercase tracking-[0.03em] transition-transform hover:-translate-y-0.5"
                  >
                    Learn More →
                  </Link>
                </div>
              </div>

              <div className="relative z-10 min-h-[220px] border-t-[3px] border-[#171717] md:col-span-6 md:min-h-[290px] md:border-l-[3px] md:border-t-0">
                <Image
                  src={withBasePath(poster.img)}
                  alt={poster.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
            </article>
          </div>
        );
      })}
    </div>
  );
}
