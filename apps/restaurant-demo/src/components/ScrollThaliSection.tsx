"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ThaliBowl {
  id: string;
  label: string;
  image: string;
  /** Percentage positions on the circular steel thali plate (center = 50, 50) */
  topPct: number;
  leftPct: number;
  sizePct: number;
  labelPos: "top" | "bottom";
  /** Entry vector when flying onto the plate */
  fromX: number;
  fromY: number;
  threshold: number;
  isCenter?: boolean;
}

const THALI_BOWLS: readonly ThaliBowl[] = [
  {
    id: "biryani",
    label: "VEG BIRYANI",
    image: "/images/veg-biryani.jpg",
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
    id: "paneer-makhani",
    label: "PANEER MAKHANI",
    image: "/images/paneer-makhani.jpg",
    topPct: 21,
    leftPct: 54,
    sizePct: 25,
    labelPos: "top",
    fromX: 20,
    fromY: -110,
    threshold: 0.25,
  },
  {
    id: "palak-paneer",
    label: "PALAK PANEER",
    image: "/images/palak-paneer.jpg",
    topPct: 34,
    leftPct: 79,
    sizePct: 23,
    labelPos: "top",
    fromX: 110,
    fromY: -50,
    threshold: 0.37,
  },
  {
    id: "paneer-tikka",
    label: "PANEER TIKKA",
    image: "/images/paneer-tikka.jpg",
    topPct: 67,
    leftPct: 76,
    sizePct: 23,
    labelPos: "bottom",
    fromX: 110,
    fromY: 70,
    threshold: 0.49,
  },
  {
    id: "gulab-jamun",
    label: "GULAB JAMUN",
    image: "/images/gulab-jamun.jpg",
    topPct: 81,
    leftPct: 48,
    sizePct: 23,
    labelPos: "bottom",
    fromX: -10,
    fromY: 110,
    threshold: 0.61,
  },
  {
    id: "dal-makhani",
    label: "DAL MAKHANI",
    image: "/images/dal-makhani.jpg",
    topPct: 67,
    leftPct: 22,
    sizePct: 23,
    labelPos: "bottom",
    fromX: -110,
    fromY: 60,
    threshold: 0.73,
  },
  {
    id: "veg-fried-rice",
    label: "VEG FRIED RICE",
    image: "/images/veg-fried-rice.jpg",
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
 * Signature scroll-driven "Scroll to fill the plate." -> "Thali taiyaar hai." section.
 * Uses GPU-only transform + opacity via requestAnimationFrame.
 * Automatically displays the completed thali on mobile (<1024px) & reduced-motion users.
 */
export function ScrollThaliSection() {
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
        const raw = -rect.top / scrollable;
        setProgress(clamp01(raw));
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

  const landedCount = THALI_BOWLS.filter((b) => progress >= b.threshold).length;
  const isComplete = progress >= 0.9 || isStaticMode;
  const pocketFade = isStaticMode ? 0 : clamp01(1 - progress / 0.22);

  return (
    <section
      ref={trackRef}
      aria-label="Interactive scroll-to-fill thali showcase"
      className={cn(
        "relative w-full bg-banana-leaf text-[#FFFBF2]",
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
          <span className="inline-flex items-center rounded-full border border-[#86EFAC]/35 bg-[#12291C]/80 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#DCFCE7]">
            Build a Zaika Thali
          </span>

          <h2 className="font-thali-serif text-[38px] font-bold leading-[42px] tracking-[-0.02em] sm:text-[50px] sm:leading-[54px] lg:text-[60px] lg:leading-[64px]">
            {isComplete ? (
              <>
                Thali{" "}
                <span className="text-[#F5B841]">taiyaar hai.</span>
              </>
            ) : progress < 0.16 ? (
              "Scroll to fill the plate."
            ) : (
              <>
                Fresh from the{" "}
                <span className="text-[#F5B841]">handi.</span>
              </>
            )}
          </h2>

          <p className="mx-auto max-w-[38ch] text-[15px] leading-[24px] text-[#D1FAE5]/85 lg:mx-0 lg:text-[17px]">
            {isComplete
              ? "And that's just seven dishes — the full sample menu has 32."
              : `${landedCount} of 7 dishes placed on the plate — keep scrolling to build the feast.`}
          </p>

          <div className="flex flex-col items-center gap-5 lg:items-start">
            <Link
              href="/menu"
              className="marigold-glow inline-flex min-h-[52px] items-center gap-2.5 rounded-full border-2 border-[#1C1917] bg-[#F5B841] px-6 text-[15px] font-extrabold text-[#1C1917] transition-transform hover:-translate-y-0.5"
            >
              <span>See the full menu</span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#1C1917] text-[#F5B841]">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>

            {/* 7 glowing progress pills */}
            <div
              className="flex items-center gap-2"
              aria-label={`${landedCount} of 7 dishes revealed`}
            >
              {THALI_BOWLS.map((bowl, idx) => {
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
          {/* Organic rotated banana-leaf oval mat matching reference */}
          <div className="bg-leaf-oval relative flex aspect-square w-full max-w-[540px] items-center justify-center p-5 sm:p-8">
            {/* Metallic Thali Rim */}
            <div className="bg-steel-rim relative aspect-square w-full rounded-full p-[3.2%]">
              {/* Inner concave steel surface */}
              <div className="bg-steel-thali relative h-full w-full rounded-full overflow-visible">
                {/* Inner pressed ring */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[6%] rounded-full border border-white/60 shadow-[inset_0_2px_10px_rgba(15,23,42,0.12)]"
                />

                {/* Signature empty-plate half-moon resting crescent that slides away on scroll */}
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

                {/* 7 Scroll-animated Katori Bowls */}
                {THALI_BOWLS.map((bowl) => {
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
                      {/* Metallic katori bowl ring */}
                      <div className="bg-steel-rim h-full w-full rounded-full p-[6%] shadow-[0_10px_22px_rgba(0,0,0,0.34)]">
                        <div className="relative h-full w-full overflow-hidden rounded-full border border-white/70 bg-[#EFE4CC]">
                          <Image
                            src={bowl.image}
                            alt={`Representative sample dish: ${bowl.label}`}
                            fill
                            sizes="(max-width: 768px) 120px, 180px"
                            className="object-cover"
                          />
                        </div>
                      </div>

                      {/* Crisp tilted cream pill label */}
                      <span
                        className={cn(
                          "absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#1C1917]/20 bg-[#FFFBF2] px-2.5 py-0.5 font-heading text-[9px] sm:text-[10px] font-black uppercase tracking-[0.03em] text-[#1C1917] shadow-md",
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

          <p className="pointer-events-none absolute -bottom-6 right-2 font-mono text-[10px] uppercase tracking-[0.06em] text-white/60 lg:bottom-0 lg:right-0">
            Dish photos are representative
          </p>
        </div>
      </div>
    </section>
  );
}
