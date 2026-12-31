"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cn, withBasePath } from "@/lib/utils";

interface SyncBowl {
  id: string;
  label: string;
  alt: string;
  image: string;
  topPct: number;
  leftPct: number;
  sizePct: number;
  labelPos: "top" | "bottom";
  fromX: number;
  fromY: number;
  threshold: number;
  isCenter?: boolean;
}

const SYNC_BOWLS: readonly SyncBowl[] = [
  {
    id: "order",
    label: "1. QR / WAITER ORDER",
    alt: "Sample Table 05 Veg Biryani representing live order intake",
    image: "/images/sample/veg-biryani.jpg",
    topPct: 50,
    leftPct: 50,
    sizePct: 30,
    labelPos: "bottom",
    fromX: 0,
    fromY: 80,
    threshold: 0.14,
    isCenter: true,
  },
  {
    id: "curry-kds",
    label: "2. CURRY KDS",
    alt: "Sample Paneer Makhani routed to Curry KDS station",
    image: "/images/sample/paneer-makhani.jpg",
    topPct: 21,
    leftPct: 54,
    sizePct: 25,
    labelPos: "top",
    fromX: 20,
    fromY: -110,
    threshold: 0.25,
  },
  {
    id: "floor-map",
    label: "3. FLOOR MAP",
    alt: "Sample Palak Paneer representing live table floor tracking",
    image: "/images/sample/palak-paneer.jpg",
    topPct: 34,
    leftPct: 79,
    sizePct: 23,
    labelPos: "top",
    fromX: 110,
    fromY: -50,
    threshold: 0.37,
  },
  {
    id: "tandoor-kds",
    label: "4. TANDOOR KDS",
    alt: "Sample Paneer Tikka routed to Tandoor KDS station",
    image: "/images/sample/paneer-tikka.jpg",
    topPct: 67,
    leftPct: 76,
    sizePct: 23,
    labelPos: "bottom",
    fromX: 110,
    fromY: 70,
    threshold: 0.49,
  },
  {
    id: "gst-bill",
    label: "5. 5% GST BILL",
    alt: "Sample Gulab Jamun in steel katori representing final GST billing",
    image: "/images/sample/gulab-jamun.jpg",
    topPct: 81,
    leftPct: 48,
    sizePct: 23,
    labelPos: "bottom",
    fromX: -10,
    fromY: 110,
    threshold: 0.61,
  },
  {
    id: "waiter-alert",
    label: "6. WAITER ALERT",
    alt: "Sample Dal Makhani representing live waiter pickup notification",
    image: "/images/sample/dal-makhani.jpg",
    topPct: 67,
    leftPct: 22,
    sizePct: 23,
    labelPos: "bottom",
    fromX: -110,
    fromY: 60,
    threshold: 0.73,
  },
  {
    id: "owner-pulse",
    label: "7. OWNER PULSE",
    alt: "Sample Veg Fried Rice representing real-time analytics increment",
    image: "/images/sample/veg-fried-rice.jpg",
    topPct: 34,
    leftPct: 23,
    sizePct: 24,
    labelPos: "top",
    fromX: -110,
    fromY: -60,
    threshold: 0.85,
  },
] as const;

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutBack(x: number): number {
  const c1 = 1.35;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

/**
 * Signature scroll-driven "Scroll to serve Table 05." -> "Table 05 taiyaar hai." section.
 * Uses GPU-only transform + opacity via requestAnimationFrame.
 * Automatically renders completed state on mobile (<1024px) & prefers-reduced-motion.
 */
export function ScrollTableSyncThali() {
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = React.useState(0);
  const [isStaticMode, setIsStaticMode] = React.useState(false);

  React.useEffect(() => {
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopMq = window.matchMedia("(min-width: 1024px)");

    const updateMode = () => {
      const shouldStatic = reducedMq.matches || !desktopMq.matches;
      setIsStaticMode(shouldStatic);
      if (shouldStatic) setProgress(1);
    };

    updateMode();
    reducedMq.addEventListener("change", updateMode);
    desktopMq.addEventListener("change", updateMode);

    let rafId = 0;
    const onScroll = () => {
      if (reducedMq.matches || !desktopMq.matches) return;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = trackRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - window.innerHeight);
        setProgress(clamp01(-rect.top / scrollable));
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      reducedMq.removeEventListener("change", updateMode);
      desktopMq.removeEventListener("change", updateMode);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const landedCount = SYNC_BOWLS.filter((b) => progress >= b.threshold).length;
  const isComplete = progress >= 0.9 || isStaticMode;
  const pocketFade = isStaticMode ? 0 : clamp01(1 - progress / 0.2);

  return (
    <section
      ref={trackRef}
      aria-label="Interactive scroll-to-fill Table 05 sync showcase"
      className={cn(
        "relative w-full bg-banana-leaf text-[#FFFBF2] border-y-2 border-[#171717]",
        isStaticMode ? "py-14 lg:py-20" : "lg:h-[260vh]",
      )}
    >
      <div
        className={cn(
          "mx-auto flex w-full max-w-[1320px] flex-col items-center justify-center gap-10 px-4 md:px-6 lg:grid lg:grid-cols-12 lg:gap-12 lg:px-8",
          !isStaticMode && "lg:sticky lg:top-[68px] lg:h-[calc(100vh-68px)] lg:py-8",
        )}
      >
        {/* Left Copy Column */}
        <div className="space-y-5 text-center lg:col-span-5 lg:text-left">
          <span className="inline-flex items-center rounded-full border border-[#86EFAC]/35 bg-[#12291C]/85 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#DCFCE7]">
            One Table · 7 Synced Steps
          </span>

          <h2 className="font-thali-serif text-[38px] font-bold leading-[42px] tracking-[-0.02em] sm:text-[50px] sm:leading-[54px] lg:text-[58px] lg:leading-[62px]">
            {isComplete ? (
              <>
                Table 05{" "}
                <span className="text-[#F5B841]">taiyaar hai.</span>
              </>
            ) : progress < 0.14 ? (
              "Scroll to serve Table 05."
            ) : (
              <>
                Synced from{" "}
                <span className="text-[#F5B841]">kitchen to bill.</span>
              </>
            )}
          </h2>

          <p className="mx-auto max-w-[38ch] text-[15px] leading-[24px] text-[#D1FAE5]/90 lg:mx-0 lg:text-[17px]">
            {isComplete
              ? "One order, 7 synced surfaces — try all 8 modules interactively in the sandbox below."
              : `${landedCount} of 7 live OS steps fired — keep scrolling to watch Sample Table 05 sync.`}
          </p>

          <div className="flex flex-col items-center gap-5 lg:items-start">
            <a
              href="#sec-simulator"
              className="marigold-glow inline-flex min-h-[52px] items-center gap-2.5 rounded-full border-2 border-[#171717] bg-[#F5B841] px-6 text-[15px] font-extrabold text-[#171717] transition-transform hover:-translate-y-0.5"
            >
              <span>Try the 8-module sandbox</span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#171717] text-[#F5B841]">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>

            {/* 7 glowing progress pills */}
            <div
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={7}
              aria-valuenow={landedCount}
              aria-label={`${landedCount} of 7 OS steps revealed`}
              className="flex items-center gap-2"
            >
              {SYNC_BOWLS.map((bowl, idx) => {
                const active = progress >= bowl.threshold || isStaticMode;
                return (
                  <span
                    key={bowl.id}
                    aria-hidden="true"
                    className={cn(
                      "h-1.5 w-7 rounded-full transition-colors duration-200",
                      active ? "bg-[#F5B841]" : "bg-white/25",
                      idx === landedCount - 1 && !isComplete && "w-9",
                    )}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Brushed-Steel Metallic Thali Plate */}
        <div className="relative flex w-full items-center justify-center lg:col-span-7">
          <div className="bg-leaf-oval relative flex aspect-square w-full max-w-[540px] items-center justify-center p-5 sm:p-8">
            <div className="bg-steel-rim relative aspect-square w-full rounded-full p-[3.2%]">
              <div className="bg-steel-thali relative h-full w-full rounded-full overflow-visible">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[6%] rounded-full border border-white/60 shadow-[inset_0_2px_10px_rgba(15,23,42,0.12)]"
                />

                {/* Empty-plate crescent pocket sliding away cleanly as dishes arrive */}
                {pocketFade > 0.01 ? (
                  <div
                    aria-hidden="true"
                    style={{
                      opacity: pocketFade,
                      transform: `translate3d(-50%, ${(1 - pocketFade) * 32}px, 0)`,
                    }}
                    className="bg-steel-pocket pointer-events-none absolute bottom-[-4%] left-1/2 z-30 h-[34%] w-[94%] rounded-b-full border-t border-white/80 will-change-transform"
                  />
                ) : null}

                {SYNC_BOWLS.map((bowl) => {
                  const local = isStaticMode
                    ? 1
                    : clamp01((progress - (bowl.threshold - 0.11)) / 0.11);
                  const eased = easeOutBack(local);
                  const tx = isStaticMode ? 0 : (1 - local) * bowl.fromX;
                  const ty = isStaticMode ? 0 : (1 - local) * bowl.fromY;
                  const scale = isStaticMode ? 1 : 0.45 + 0.55 * eased;
                  const opacity = isStaticMode ? 1 : clamp01(local * 1.35);

                  return (
                    <div
                      key={bowl.id}
                      style={{
                        top: `${bowl.topPct}%`,
                        left: `${bowl.leftPct}%`,
                        width: `${bowl.sizePct}%`,
                        opacity,
                        transform: `translate3d(calc(-50% + ${tx}px), calc(-50% + ${ty}px), 0) scale(${scale})`,
                        zIndex: bowl.isCenter ? 20 : 10,
                      }}
                      className="pointer-events-none absolute aspect-square will-change-transform"
                    >
                      <div className="bg-steel-rim h-full w-full rounded-full p-[6%] shadow-[0_10px_22px_rgba(0,0,0,0.34)]">
                        <div className="relative h-full w-full overflow-hidden rounded-full border border-white/70 bg-[#EFE4CC]">
                          <Image
                            src={withBasePath(bowl.image)}
                            alt={bowl.alt}
                            fill
                            sizes="(max-width: 768px) 120px, 180px"
                            className="object-cover"
                          />
                        </div>
                      </div>
                      <span
                        className={cn(
                          "absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#171717]/20 bg-[#FFFBF2] px-2.5 py-0.5 font-heading text-[8px] sm:text-[10px] font-black uppercase tracking-[0.03em] text-[#171717] shadow-md",
                          bowl.labelPos === "top"
                            ? "-top-3 -rotate-2"
                            : "-bottom-3 rotate-1",
                        )}
                      >
                        {bowl.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <p className="pointer-events-none absolute -bottom-6 right-2 font-mono text-[10px] uppercase tracking-[0.05em] text-white/65 lg:bottom-0 lg:right-0">
            Sample data · Zaika Spice Kitchen (photos representative)
          </p>
        </div>
      </div>
    </section>
  );
}
