import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MonitorSmartphone } from "lucide-react";
import { BYOD_HARDWARE_GUIDE, PRODUCT_SURFACES } from "@/data/modules";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";
import {
  JsonLd,
  buildBreadcrumbJsonLd,
  buildSoftwareApplicationJsonLd,
} from "@/components/seo/JsonLd";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Product Surfaces & BYOD Hardware Guide | Truptra Dine-In",
  description:
    "Explore Guest QR, Floor Map, Station KDS, Waiter App, GST POS, Analytics, and Security surfaces with honest Phase 1–4 badges and printer guidance.",
  alternates: { canonical: "/product" },
};

export default function ProductPage() {
  return (
    <div className="w-full">
      <JsonLd data={buildSoftwareApplicationJsonLd()} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Product", path: "/product" },
        ])}
      />
      <section className="mx-auto w-full max-w-[1280px] px-4 py-12 md:px-6 lg:px-8 lg:py-16 space-y-6">
        <Badge variant="mvp-dev">Core Dine-In MVP · Pilot Development</Badge>
        <h1 className="max-w-[26ch] font-heading text-[30px] font-bold leading-[36px] tracking-[-0.025em] text-[#171717] sm:text-[40px] sm:leading-[46px]">
          Seven dedicated screens—because a hot kitchen shouldn&apos;t use the same UI as a billing counter.
        </h1>
        <p className="max-w-[68ch] text-[16px] leading-[25px] text-[#525252]">
          Every surface below carries its verified build phase from our public roadmap. Zero vaporware, zero hidden KDS or QR bundle traps, and practical fallbacks for real Indian dinner shifts.
        </p>

        {/* Surface jump-nav */}
        <nav
          aria-label="Jump to product surface"
          className="no-scrollbar flex gap-2 overflow-x-auto pt-2 pb-1"
        >
          {PRODUCT_SURFACES.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap rounded-full border border-[#E5E2DC] bg-white px-3.5 text-[13px] font-semibold text-[#525252] transition-colors hover:border-[#C94A16] hover:text-[#171717]"
            >
              {s.eyebrow.replace("Surface ", "")}. {s.title.split(" ").slice(0, 2).join(" ")}
            </a>
          ))}
        </nav>
      </section>

      <div className="mx-auto w-full max-w-[1280px] px-4 pb-12 md:px-6 lg:px-8 space-y-8">
        {PRODUCT_SURFACES.map((surface, index) => {
          const isDark = Boolean(surface.darkPreview);
          return (
            <section
              key={surface.id}
              id={surface.id}
              data-theme={isDark ? "kds-dark" : undefined}
              className={cn(
                "scroll-mt-24 grid grid-cols-1 gap-8 rounded-[16px] border p-6 sm:p-8 lg:grid-cols-12 lg:items-center",
                isDark
                  ? "border-[#2A2D35] bg-[#0C0D10] text-[#F5F5F7]"
                  : "border-[#E5E2DC] bg-white text-[#171717]",
              )}
            >
              <div
                className={cn(
                  "space-y-4 lg:col-span-7",
                  index % 2 === 1 && "lg:order-2",
                )}
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={cn(
                      "font-mono text-[12px] font-semibold uppercase tracking-[0.04em]",
                      isDark ? "text-[#E8632B]" : "text-[#A93B0E]",
                    )}
                  >
                    {surface.eyebrow}
                  </span>
                  <Badge variant={surface.badgeVariant}>{surface.badgeLabel}</Badge>
                </div>
                <h2 className="font-heading text-[24px] font-bold leading-[30px] tracking-[-0.015em]">
                  {surface.title}
                </h2>
                <p
                  className={cn(
                    "max-w-[64ch] text-[15px] leading-[24px]",
                    isDark ? "text-[#A1A6B3]" : "text-[#525252]",
                  )}
                >
                  {surface.description}
                </p>
                <ul className="space-y-2 text-[14px] leading-[20px]">
                  {surface.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className={cn(
                          "mt-0.5 h-4 w-4 shrink-0",
                          isDark ? "text-[#22C55E]" : "text-[#15803D]",
                        )}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={cn(
                  "rounded-[12px] border p-5 space-y-3 lg:col-span-5",
                  isDark
                    ? "border-[#2A2D35] bg-[#16181D]"
                    : "border-[#E5E2DC] bg-[#FAF9F7]",
                  index % 2 === 1 && "lg:order-1",
                )}
              >
                <p
                  className={cn(
                    "font-mono text-[11px] font-semibold uppercase tracking-[0.04em]",
                    isDark ? "text-[#93C5FD]" : "text-[#6B6B6B]",
                  )}
                >
                  Recommended Screen / Device
                </p>
                <p className="text-[14px] font-semibold leading-[21px]">
                  {surface.deviceNote}
                </p>
                <div
                  className={cn(
                    "border-t pt-3 flex items-center justify-between gap-2 text-[13px] leading-[19px]",
                    isDark
                      ? "border-[#2A2D35] text-[#A1A6B3]"
                      : "border-[#E5E2DC] text-[#525252]",
                  )}
                >
                  <Link
                    href="/demo"
                    className={cn(
                      "inline-flex items-center gap-1.5 font-semibold underline underline-offset-4",
                      isDark ? "text-[#E8632B]" : "text-[#A93B0E]",
                    )}
                  >
                    <span>Try this surface live inside the Interactive Demo</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* BYOD Hardware & Thermal Printer Guide */}
      <section
        aria-labelledby="hardware-heading"
        className="w-full border-y border-[#E5E2DC] bg-[#F3F1ED] py-16"
      >
        <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2 max-w-[64ch]">
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#A93B0E]">
                BYOD Hardware &amp; Printers
              </p>
              <h2
                id="hardware-heading"
                className="font-heading text-[26px] font-bold leading-[32px] tracking-[-0.02em] text-[#171717] lg:text-[34px] lg:leading-[42px]"
              >
                Zero forced hardware bundles.
              </h2>
            </div>
            <Button asChild variant="primary" size="md">
              <Link href="/demo">
                <span>Launch Sandbox Preview</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BYOD_HARDWARE_GUIDE.map((item) => (
              <Card key={item.title} className="flex h-full flex-col gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#E5E2DC] bg-[#FFF3ED] text-[#A93B0E]">
                  <MonitorSmartphone className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-[17px] font-semibold text-[#171717]">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[21px] text-[#525252] flex-1">
                  {item.detail}
                </p>
                <p className="border-t border-[#E5E2DC] pt-2.5 font-mono text-[11px] text-[#6B6B6B]">
                  {item.compatibility}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
