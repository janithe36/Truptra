import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import config, { demoRobotsMeta, isDemoMode } from "@/config/restaurant-config";
import { PARTY_PACKAGES } from "@/data/parties";
import { formatInr } from "@/lib/money";

export const metadata: Metadata = {
  title: isDemoMode
    ? `Parties & Group Dining (Demo) | ${config.name}`
    : `Parties & Group Dining | ${config.name}`,
  robots: demoRobotsMeta,
};

export default function PartiesIndexPage() {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 py-12 md:px-6 lg:px-8 space-y-10">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#B84214]">
            Party? Hum hain na! · 6 Occasion Spreads
          </p>
          <h1 className="font-heading text-[32px] font-extrabold leading-[38px] tracking-[-0.02em] text-[#1C1917] sm:text-[42px] sm:leading-[48px]">
            Celebrations made effortless with honest per-head pure-veg spreads.
          </h1>
          <p className="text-[15px] leading-[24px] text-[#57534E]">
            Every package shows transparent per-head INR estimates (sample demo figures; 5% GST extra in live venues) with zero surprise charges and strict Jain prep available on request.
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-[20px] border border-[#E8DDD0] aspect-[4/3]">
            <Image
              src="/images/thali-spread.jpg"
              alt="North Indian pure vegetarian celebratory thali spread (sample demo image)"
              width={800}
              height={600}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PARTY_PACKAGES.map((pkg) => (
          <article
            key={pkg.slug}
            className="flex flex-col rounded-[16px] border border-[#E8DDD0] bg-white p-6 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <Sparkles className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
              <span className="font-mono text-[12px] font-bold text-[#15803D] tabular-nums">
                {formatInr(pkg.perHeadPaise)} / head*
              </span>
            </div>
            <h2 className="font-heading text-[21px] font-bold text-[#1C1917]">
              {pkg.title}
            </h2>
            <p className="text-[13px] font-semibold text-[#B45309]">{pkg.hindiSubtitle}</p>
            <p className="flex-1 text-[14px] leading-[21px] text-[#57534E]">{pkg.summary}</p>
            <p className="font-mono text-[12px] text-[#57534E]">
              {pkg.minGuests}–{pkg.maxGuests} guests · {pkg.seatingNote}
            </p>
            <Link
              href={`/parties/${pkg.slug}`}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] bg-[#B84214] px-4 text-[14px] font-bold text-white hover:bg-[#95340F]"
            >
              <span>See Sample Spread</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
