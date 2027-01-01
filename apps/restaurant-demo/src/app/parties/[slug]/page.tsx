import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarCheck, CheckCircle2, Phone } from "lucide-react";
import config, { demoRobotsMeta, isDemoMode } from "@/config/restaurant-config";
import { getPartyBySlug, PARTY_PACKAGES } from "@/data/parties";
import { calculateOrderTotals, formatInr } from "@/lib/money";

export function generateStaticParams() {
  return PARTY_PACKAGES.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPartyBySlug(slug);
  return {
    title: pkg
      ? isDemoMode
        ? `${pkg.title} (Demo) | ${config.name}`
        : `${pkg.title} | ${config.name}`
      : config.name,
    robots: demoRobotsMeta,
  };
}

export default async function PartyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = getPartyBySlug(slug);
  if (!pkg) notFound();

  const perHeadTax = calculateOrderTotals(pkg.perHeadPaise);

  return (
    <div className="mx-auto w-full max-w-[1100px] px-4 py-12 md:px-6 lg:px-8 space-y-10">
      <Link
        href="/parties"
        className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#57534E] hover:text-[#B84214]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>All 6 party packages</span>
      </Link>

      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <p className="text-[16px] font-semibold text-[#B45309]">{pkg.hindiSubtitle}</p>
          <h1 className="font-heading text-[32px] font-extrabold leading-[38px] text-[#1C1917] sm:text-[42px] sm:leading-[48px]">
            {pkg.title}
          </h1>
          <p className="text-[16px] leading-[25px] text-[#57534E]">{pkg.summary}</p>
          <div className="flex flex-wrap gap-3 pt-1 font-mono text-[13px] tabular-nums">
            <span className="rounded-full border border-[#15803D]/30 bg-[#DCFCE7] px-3.5 py-1.5 font-bold text-[#14532D]">
              {formatInr(perHeadTax.subtotalPaise)} + 5% GST ({formatInr(perHeadTax.grandTotalPaise, true)} / head*)
            </span>
            <span className="rounded-full border border-[#E8DDD0] bg-white px-3.5 py-1.5 font-semibold text-[#1C1917]">
              {pkg.minGuests}–{pkg.maxGuests} Guests
            </span>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/book"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-[10px] bg-[#B84214] px-6 text-[15px] font-bold text-white hover:bg-[#95340F]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>Book Online (Demo)</span>
            </Link>
            <span className="inline-flex min-h-[48px] items-center gap-2 rounded-[10px] border border-[#E8DDD0] bg-white px-5 font-mono text-[13px] font-semibold text-[#1C1917]">
              <Phone className="h-4 w-4 text-[#B84214]" aria-hidden="true" />
              <span>Call {config.contact.phoneDisplay}</span>
            </span>
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-[20px] border border-[#E8DDD0] aspect-[4/3]">
            <Image
              src="/images/thali-spread.jpg"
              alt={`${pkg.title} sample pure veg spread`}
              width={800}
              height={600}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-[16px] border border-[#E8DDD0] bg-white p-6 space-y-4">
          <h2 className="font-heading text-[20px] font-bold text-[#1C1917]">
            Sample Dish Spread
          </h2>
          <ul className="space-y-3 text-[14px] leading-[21px] text-[#57534E]">
            {pkg.sampleSpread.map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[16px] border border-[#E8DDD0] bg-[#FFF0E6] p-6 space-y-4">
          <h2 className="font-heading text-[20px] font-bold text-[#1C1917]">
            Highlights &amp; Seating
          </h2>
          <p className="text-[14px] font-semibold text-[#95340F]">{pkg.seatingNote}</p>
          <ul className="space-y-3 text-[14px] leading-[21px] text-[#1C1917]">
            {pkg.highlights.map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B84214]" aria-hidden="true" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="text-[12px] text-[#57534E]">
        *Fictional sample estimate for the {config.name} demo website. No real booking or payment is collected.
      </p>
    </div>
  );
}
