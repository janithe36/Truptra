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
import { StackedSurfaceDeckEnhancer } from "./StackedSurfaceDeckEnhancer";

type IconKey =
  | "smartphone"
  | "chef-hat"
  | "receipt"
  | "layout-grid"
  | "bar-chart"
  | "boxes";

const ICON_MAP: Record<
  IconKey,
  React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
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

const DECK_ROOT_ID = "surface-deck-root";

/**
 * Server-rendered sticky sliding card-deck for the 6 bold surface poster cards.
 * Keeps 100% crawlable SSR HTML and zero React hydration overhead for cards/icons/images.
 * Desktop scroll depth scale attaches lazily via StackedSurfaceDeckEnhancer near viewport.
 */
export function StackedSurfaceDeck({ items }: StackedSurfaceDeckProps) {
  return (
    <div id={DECK_ROOT_ID} className="space-y-6 md:space-y-12 pb-2 md:pb-8">
      {items.map((poster, idx) => {
        const Icon = ICON_MAP[poster.iconKey];
        const stickyTopPx = 86 + idx * 14;

        return (
          <div
            key={poster.id}
            data-stack-wrapper={idx}
            style={{
              top: `${stickyTopPx}px`,
              zIndex: idx + 1,
            }}
            className="w-full md:motion-safe:sticky"
          >
            <article
              data-stack-card={idx}
              className={cn(
                "relative grid grid-cols-1 overflow-hidden rounded-[22px] border-[3px] border-[#171717] retro-shadow-lg md:grid-cols-12 origin-top will-change-transform transition-shadow duration-200",
                poster.bg,
                poster.text,
              )}
            >
              {/* Subtle depth dimming veil controlled smoothly via scroll on desktop */}
              <div
                data-stack-veil={idx}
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

      <StackedSurfaceDeckEnhancer rootId={DECK_ROOT_ID} count={items.length} />
    </div>
  );
}
