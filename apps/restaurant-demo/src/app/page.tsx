import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Clock, MapPin, PartyPopper, ShieldCheck, Sparkles, Utensils } from "lucide-react";
import config from "@/config/restaurant-config.json";
import { SIGNATURE_DISHES } from "@/data/menu";
import { PARTY_PACKAGES } from "@/data/parties";
import { formatInr } from "@/lib/money";
import { VegMarker } from "@/components/VegMarker";

export default function RestaurantHomePage() {
  return (
    <div className="w-full">
      {/* Full-bleed Warm Editorial Hero */}
      <section className="relative w-full overflow-hidden bg-[#1C1917]">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-dining-hall.jpg"
            alt="Warmly lit pure vegetarian family dining hall at Zaika Spice Kitchen (sample demo image)"
            fill
            priority
            className="object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/90 via-[#1C1917]/50 to-[#1C1917]/40" />
        </div>

        <div className="relative mx-auto flex min-h-[520px] w-full max-w-[1280px] flex-col justify-end px-4 py-14 md:px-6 lg:min-h-[580px] lg:px-8 lg:py-20">
          <div className="max-w-[660px] space-y-5 text-white">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#86EFAC]/40 bg-[#142E1E]/90 px-3 py-1 text-[12px] font-semibold text-[#DCFCE7]">
                <span className="h-2 w-2 rounded-full bg-[#22C55E]" aria-hidden="true" />
                {config.dietaryBadge}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE68A]/35 bg-[#1C1917]/80 px-3 py-1 font-mono text-[11px] text-[#FDE68A]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                SAMPLE HOURS · 12 PM – 11:30 PM
              </span>
            </div>

            <p className="text-[20px] font-semibold text-[#FDBA74] sm:text-[24px]">
              {config.hindiTagline}
            </p>

            <h1 className="font-heading text-[34px] font-extrabold leading-[40px] tracking-[-0.025em] sm:text-[48px] sm:leading-[54px]">
              Warm homestyle flavours, zero fuss, built for every generation at the table.
            </h1>

            <p className="max-w-[54ch] text-[16px] leading-[25px] text-[#E7E5E4]">
              {config.englishTagline} Order straight from our kitchen at exact dine-in prices, or reserve a family booth in seconds.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <Link
                href="/menu"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[12px] bg-[#B84214] px-6 text-[15px] font-bold text-white transition-colors hover:bg-[#95340F]"
              >
                <Utensils className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>See Full Menu (32 Dishes)</span>
              </Link>
              <Link
                href="/book"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[12px] border border-white/40 bg-white/10 px-6 text-[15px] font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Book a Family Table</span>
              </Link>
            </div>

            <p className="flex items-center gap-1.5 pt-1 text-[13px] text-[#D6D3D1]">
              <MapPin className="h-4 w-4 shrink-0 text-[#FDBA74]" aria-hidden="true" />
              <span>{config.contact.landmark} · Demo Showcase Storefront</span>
            </p>
          </div>
        </div>
      </section>

      {/* House Favourites (6 Signature Dishes with real local photography) */}
      <section className="mx-auto w-full max-w-[1280px] px-4 py-16 md:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-[#B84214]">
              House Favourites · Sample Menu
            </p>
            <h2 className="font-heading text-[28px] font-extrabold leading-[34px] tracking-[-0.02em] text-[#1C1917] sm:text-[36px]">
              Dishes families come back for every weekend.
            </h2>
          </div>
          <Link
            href="/menu"
            className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#B84214] underline-offset-4 hover:underline shrink-0"
          >
            <span>Explore all 9 categories</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SIGNATURE_DISHES.map((dish) => (
            <article
              key={dish.id}
              className="group overflow-hidden rounded-[16px] border border-[#E8DDD0] bg-white transition-shadow hover:shadow-md flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F1E8]">
                {dish.image ? (
                  <Image
                    src={dish.image}
                    alt={`Sample menu dish: ${dish.name}`}
                    width={800}
                    height={600}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : null}
              </div>
              <div className="flex flex-1 flex-col gap-2.5 p-5">
                <div className="flex items-center justify-between gap-2">
                  <VegMarker isJain={dish.isJain} label="Pure Veg" />
                  <span className="font-mono text-[11px] font-semibold uppercase text-[#78716C]">
                    {dish.spiceLevel}
                  </span>
                </div>
                <h3 className="font-heading text-[19px] font-bold text-[#1C1917]">
                  {dish.name}
                </h3>
                <p className="flex-1 text-[14px] leading-[21px] text-[#57534E]">
                  {dish.description}
                </p>
                <div className="flex items-center justify-between border-t border-[#E8DDD0] pt-3 tabular-nums">
                  <p className="text-[14px] font-bold text-[#1C1917]">
                    {dish.halfPaise ? (
                      <>
                        Half {formatInr(dish.halfPaise)} · Full {formatInr(dish.fullPaise)}
                      </>
                    ) : (
                      formatInr(dish.fullPaise)
                    )}
                  </p>
                  <Link
                    href="/menu"
                    className="text-[13px] font-bold text-[#B84214] hover:underline"
                  >
                    Add →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Direct Ordering Value Band */}
      <section className="w-full border-y border-[#E8DDD0] bg-[#FFF0E6] py-14">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-6 px-4 md:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-[68ch] space-y-2">
            <p className="inline-flex items-center gap-1.5 font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#95340F]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Zero Commission · Exact Dine-In Prices
            </p>
            <h2 className="font-heading text-[24px] font-extrabold leading-[30px] text-[#1C1917] sm:text-[32px] sm:leading-[38px]">
              Order direct from our kitchen — no inflated marketplace markups.
            </h2>
            <p className="text-[15px] leading-[24px] text-[#57534E]">
              In this demo flow, pickup orders pay at the counter and local delivery uses Cash on Delivery—zero online payment collection required.
            </p>
          </div>
          <Link
            href="/order"
            className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 rounded-[12px] bg-[#B84214] px-7 text-[15px] font-bold text-white hover:bg-[#95340F]"
          >
            <span>Try Direct Order Flow</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Ambience & Seating Zones */}
      <section className="mx-auto w-full max-w-[1280px] px-4 py-16 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="space-y-2">
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#B84214]">
                Two Decks + Ground Floor Access
              </p>
              <h2 className="font-heading text-[28px] font-extrabold leading-[34px] text-[#1C1917] sm:text-[36px]">
                Dadi to the youngest grandchild — everyone gets a great seat.
              </h2>
            </div>

            <div className="space-y-3">
              {config.seatingZones.map((zone) => (
                <div
                  key={zone.id}
                  className="rounded-[12px] border border-[#E8DDD0] bg-white p-4 space-y-1"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-heading text-[16px] font-bold text-[#1C1917]">
                      {zone.name}
                    </h3>
                    <span className="font-mono text-[11px] font-semibold text-[#95340F]">
                      {zone.capacity}
                    </span>
                  </div>
                  <p className="text-[14px] leading-[20px] text-[#57534E]">{zone.note}</p>
                </div>
              ))}
            </div>

            <Link
              href="/visit"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] border border-[#E8DDD0] bg-white px-5 text-[14px] font-bold text-[#1C1917] hover:bg-[#F7F1E8]"
            >
              <span>See Hours, Parking &amp; Visit Info</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[20px] border border-[#E8DDD0] bg-[#F7F1E8] aspect-[16/10] relative">
              <Image
                src="/images/garden-deck.jpg"
                alt="Evening garden deck courtyard with warm fairy lights and terracotta planters (sample demo image)"
                width={960}
                height={600}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6 Occasion Party Pages (Desi Dera playbook) */}
      <section className="w-full border-t border-[#E8DDD0] bg-[#F7F1E8] py-16">
        <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2 max-w-[64ch]">
              <p className="inline-flex items-center gap-1.5 font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#B84214]">
                <PartyPopper className="h-4 w-4" aria-hidden="true" />
                Party? Hum hain na!
              </p>
              <h2 className="font-heading text-[28px] font-extrabold leading-[34px] text-[#1C1917] sm:text-[36px]">
                Group dining &amp; celebration spreads with honest per-head pricing.
              </h2>
            </div>
            <Link
              href="/parties"
              className="text-[14px] font-bold text-[#B84214] hover:underline shrink-0"
            >
              View all 6 occasion pages →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PARTY_PACKAGES.map((pkg) => (
              <Link
                key={pkg.slug}
                href={`/parties/${pkg.slug}`}
                className="group flex flex-col rounded-[16px] border border-[#E8DDD0] bg-white p-6 transition-colors hover:border-[#B84214]"
              >
                <div className="flex items-center justify-between gap-2">
                  <Sparkles className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                  <span className="font-mono text-[12px] font-semibold text-[#15803D] tabular-nums">
                    From {formatInr(pkg.perHeadPaise)} / head*
                  </span>
                </div>
                <h3 className="mt-3 font-heading text-[19px] font-bold text-[#1C1917] group-hover:text-[#B84214]">
                  {pkg.title}
                </h3>
                <p className="mt-0.5 text-[13px] font-medium text-[#B45309]">
                  {pkg.hindiSubtitle}
                </p>
                <p className="mt-2.5 flex-1 text-[14px] leading-[21px] text-[#57534E]">
                  {pkg.summary}
                </p>
                <p className="mt-4 font-mono text-[11px] font-semibold text-[#57534E]">
                  {pkg.minGuests}–{pkg.maxGuests} guests · View spread →
                </p>
              </Link>
            ))}
          </div>
          <p className="text-[12px] text-[#57534E]">
            *Sample per-head estimates for demo showcase purposes only (5% GST extra in live venues).
          </p>
        </div>
      </section>
    </div>
  );
}
