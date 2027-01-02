import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { RESTAURANT_FORMATS } from "@/data/modules";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { withBasePath } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Format Fit Guide for Indian Dine-In Venues | Ziyavo",
  description:
    "Honest format-fit guide for Casual Dining, Cafes, 2–10 Outlet Brands, and QSRs—plus where Ziyavo is not the right fit today (Swiggy/Zomato P4+).",
  alternates: { canonical: "/for-restaurants" },
};

const GOOD_FIT = [
  "Casual dining restaurants (15–60 tables) handling multi-round orders and peak dinner rush",
  "Cafes & bakeries wanting separate barista and hot-kitchen KDS queues",
  "Emerging 2–10 outlet dine-in brands outgrowing basic counter-only billing apps (central controls Phase 2)",
  "Operators who want printed menus + Waiter App co-equal alongside optional zero-login QR",
  "Teams that already own tablets, phones, PCs, and 58mm/80mm thermal printers",
] as const;

const WAIT_FIT = [
  "Delivery-only cloud kitchens generating 70%+ volume from Swiggy & Zomato (direct sync is Phase 4+)",
  "Tiny 4–6 table eateries with no kitchen station routing where a free/basic counter tool suffices",
  "Luxury white-glove fine dining venues that prefer strictly table-side service without digital guest menus",
  "Teams requiring native Windows SQLite offline desktop apps or full ERP recipe costing on Day 1",
] as const;

export default function ForRestaurantsPage() {
  return (
    <div className="w-full">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "For Restaurants", path: "/for-restaurants" },
        ])}
      />
      <section className="mx-auto w-full max-w-[1280px] px-4 py-12 md:px-6 lg:px-8 lg:py-16 space-y-4">
        <Badge variant="mvp-dev">India-First Dine-In Focus</Badge>
        <h1 className="max-w-[26ch] font-heading text-[30px] font-bold leading-[36px] tracking-[-0.025em] text-[#171717] sm:text-[42px] sm:leading-[48px]">
          Built for lively Indian dine-in rooms—and upfront about where it fits best.
        </h1>
        <p className="max-w-[68ch] text-[16px] leading-[25px] text-[#525252]">
          Every venue handles peak service differently. Explore how {siteConfig.brandName} maps to four Indian formats, and read our candid fit checklist before booking a call.
        </p>
      </section>

      <div className="mx-auto w-full max-w-[1280px] px-4 pb-16 md:px-6 lg:px-8 space-y-8">
        {RESTAURANT_FORMATS.map((fmt, idx) => (
          <section
            key={fmt.id}
            id={fmt.id}
            className="scroll-mt-24 grid grid-cols-1 gap-8 rounded-[16px] border border-[#E5E2DC] bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
          >
            <div className={idx % 2 === 1 ? "space-y-4 lg:col-span-7 lg:order-2" : "space-y-4 lg:col-span-7"}>
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant={fmt.readinessVariant}>{fmt.readinessLabel}</Badge>
                <span className="font-mono text-[12px] text-[#6B6B6B]">{fmt.idealTables}</span>
              </div>
              <h2 className="font-heading text-[24px] font-bold leading-[30px] tracking-[-0.015em] text-[#171717]">
                {fmt.label}: {fmt.headline}
              </h2>
              <p className="text-[15px] leading-[24px] text-[#525252]">{fmt.description}</p>
              <ul className="space-y-2 text-[14px] leading-[20px] text-[#171717]">
                {fmt.workflows.map((wf) => (
                  <li key={wf} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                    <span>{wf}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 pt-1">
                {fmt.hardwareChips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-[#E5E2DC] bg-[#F3F1ED] px-3 py-1 text-[12px] font-medium text-[#171717]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <p className="rounded-[10px] border border-[#E5E2DC] bg-[#FAF9F7] px-3.5 py-2.5 text-[13px] text-[#525252]">
                {fmt.honestNote}
              </p>
            </div>

            <div className={idx % 2 === 1 ? "lg:col-span-5 lg:order-1" : "lg:col-span-5"}>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-[#E5E2DC] bg-[#F3F1ED]">
                <Image
                  src={withBasePath(fmt.imagePath)}
                  alt={fmt.imageAlt}
                  width={800}
                  height={500}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Honest Fit Checklist */}
      <section
        aria-labelledby="honest-fit-heading"
        className="w-full border-y border-[#E5E2DC] bg-[#F3F1ED] py-16"
      >
        <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8 space-y-8">
          <div className="max-w-[68ch] space-y-2">
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#A93B0E]">
              Honest Fit Checklist
            </p>
            <h2
              id="honest-fit-heading"
              className="font-heading text-[26px] font-bold leading-[32px] tracking-[-0.02em] text-[#171717] lg:text-[34px]"
            >
              We&apos;d rather tell you upfront when to wait.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-[12px] border border-[#15803D]/30 bg-white p-6 space-y-4">
              <Badge variant="available">Strong Fit for Pilot</Badge>
              <ul className="space-y-3 text-[14px] leading-[21px] text-[#171717]">
                {GOOD_FIT.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[12px] border border-[#B45309]/30 bg-white p-6 space-y-4">
              <Badge variant="planned">Wait or Pick Another Tool Today</Badge>
              <ul className="space-y-3 text-[14px] leading-[21px] text-[#525252]">
                {WAIT_FIT.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button asChild variant="primary" size="md">
              <Link href="/contact?intent=demo">
                <span>Check Fit With Founders</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="md">
              <Link href="/pune">
                <span>See Pune Founding Pilot</span>
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
