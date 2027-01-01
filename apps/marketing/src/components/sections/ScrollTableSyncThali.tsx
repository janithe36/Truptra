import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cn, withBasePath } from "@/lib/utils";
import { ScrollTableSyncEnhancer } from "./ScrollTableSyncEnhancer";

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

const BOWL_META = SYNC_BOWLS.map((b) => ({
  id: b.id,
  fromX: b.fromX,
  fromY: b.fromY,
  threshold: b.threshold,
}));

const SECTION_ID = "sec-table-sync";

/**
 * Server-rendered scroll-driven "Table 05 taiyaar hai." thali showcase.
 * Full crawlable SSR HTML renders completed at opacity: 1 (zero CLS, zero mobile JS overhead).
 * Desktop scroll animation attaches lazily via ScrollTableSyncEnhancer when near viewport.
 */
export function ScrollTableSyncThali() {
  return (
    <section
      id={SECTION_ID}
      aria-label="Interactive scroll-to-fill Table 05 sync showcase"
      className="relative w-full bg-banana-leaf text-[#FFFBF2] border-y-2 border-[#171717] py-14 lg:py-20 motion-safe:lg:py-0 motion-safe:lg:h-[260vh]"
    >
      <div className="mx-auto flex w-full max-w-[1320px] flex-col items-center justify-center gap-10 px-4 md:px-6 lg:grid lg:grid-cols-12 lg:gap-12 lg:px-8 motion-safe:lg:sticky motion-safe:lg:top-[68px] motion-safe:lg:h-[calc(100vh-68px)] motion-safe:lg:py-8">
        {/* Left Copy Column */}
        <div className="space-y-5 text-center lg:col-span-5 lg:text-left">
          <span className="inline-flex items-center rounded-full border border-[#86EFAC]/35 bg-[#12291C]/85 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#DCFCE7]">
            One Table · 7 Synced Steps
          </span>

          <h2
            data-thali-heading
            className="font-thali-serif text-[38px] font-bold leading-[42px] tracking-[-0.02em] sm:text-[50px] sm:leading-[54px] lg:text-[58px] lg:leading-[62px]"
          >
            Table 05 <span className="text-[#F5B841]">taiyaar hai.</span>
          </h2>

          <p
            data-thali-subtitle
            className="mx-auto max-w-[38ch] text-[15px] leading-[24px] text-[#D1FAE5]/90 lg:mx-0 lg:text-[17px]"
          >
            One order, 7 synced surfaces — try all 8 modules interactively in the sandbox below.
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

            <div
              data-thali-progress
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={7}
              aria-valuenow={7}
              aria-label="7 of 7 OS steps revealed"
              className="flex items-center gap-2"
            >
              {SYNC_BOWLS.map((bowl) => (
                <span
                  key={bowl.id}
                  data-thali-pill
                  aria-hidden="true"
                  className="h-1.5 w-7 rounded-full bg-[#F5B841] transition-colors duration-200"
                />
              ))}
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

                {/* Empty-plate crescent pocket revealed only when desktop scroll enhancer runs */}
                <div
                  data-thali-pocket
                  aria-hidden="true"
                  style={{ opacity: 0, transform: "translate3d(-50%, 32px, 0)" }}
                  className="bg-steel-pocket pointer-events-none absolute bottom-[-4%] left-1/2 z-30 h-[34%] w-[94%] rounded-b-full border-t border-white/80 will-change-transform"
                />

                {SYNC_BOWLS.map((bowl) => (
                  <div
                    key={bowl.id}
                    data-thali-bowl={bowl.id}
                    style={{
                      top: `${bowl.topPct}%`,
                      left: `${bowl.leftPct}%`,
                      width: `${bowl.sizePct}%`,
                      opacity: 1,
                      transform: "translate3d(-50%, -50%, 0) scale(1)",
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
                ))}
              </div>
            </div>
          </div>

          <p className="pointer-events-none absolute -bottom-6 right-2 font-mono text-[10px] uppercase tracking-[0.05em] text-white/65 lg:bottom-0 lg:right-0">
            Sample data · Zaika Spice Kitchen (photos representative)
          </p>
        </div>
      </div>

      <ScrollTableSyncEnhancer sectionId={SECTION_ID} bowls={BOWL_META} />
    </section>
  );
}
