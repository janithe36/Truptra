import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CakeSlice,
  CalendarCheck,
  Clock,
  Coffee,
  GraduationCap,
  MapPin,
  PartyPopper,
  Phone,
  Sparkles,
  Trees,
  Users,
  Utensils,
} from "lucide-react";
import config from "@/config/restaurant-config.json";
import { PARTY_PACKAGES } from "@/data/parties";
import { formatInr } from "@/lib/money";
import { ScrollThaliSection } from "@/components/ScrollThaliSection";
import { DishShowcaseSection } from "@/components/DishShowcaseSection";
import { cn } from "@/lib/utils";

const MARQUEE_ITEMS = [
  "100% Pure Veg",
  "Family Dining",
  "Twinkling Garden Deck",
  "Jain Options Available",
  "Order Direct · 0% Markup",
  "Birthday & Kitty Parties",
] as const;

const VIBE_CARDS = [
  { icon: Utensils, tone: "bg-[#15803D] text-white", title: "100% Pure Veg", note: "Dedicated vegetarian kitchen with Jain options." },
  { icon: Trees, tone: "bg-[#166534] text-white", title: "Garden Dining", note: "Twilight courtyard lights & planters." },
  { icon: Users, tone: "bg-[#EA580C] text-white", title: "Family Tables", note: "Ground-floor booths for elders & kids." },
  { icon: PartyPopper, tone: "bg-[#B91C1C] text-white", title: "Party Spreads", note: "Honest per-head packages for 8–60 guests." },
] as const;

const TOUR_TILES = [
  { src: "/images/paneer-tikka.jpg", tag: "TANDOOR", label: "Live Charcoal Grill" },
  { src: "/images/garden-deck.jpg", tag: "GARDEN", label: "Evening Courtyard" },
  { src: "/images/paneer-makhani.jpg", tag: "HANDI", label: "Creamy Makhani" },
  { src: "/images/veg-biryani.jpg", tag: "BIRYANI", label: "Clay-Pot Dum" },
  { src: "/images/gulab-jamun.jpg", tag: "DESSERT", label: "Warm Gulab Jamun" },
] as const;

const PARTY_CARD_THEMES: readonly {
  bg: string;
  text: string;
  sub: string;
  btnPrimary: string;
  iconBg: string;
  icon: typeof CakeSlice;
  img: string;
}[] = [
  { bg: "bg-[#EA580C]", text: "text-white", sub: "text-[#FEF08A]", btnPrimary: "bg-[#FFFBF2] text-[#1C1917]", iconBg: "bg-[#FFFBF2] text-[#EA580C]", icon: CakeSlice, img: "/images/garden-deck.jpg" },
  { bg: "bg-[#B91C1C]", text: "text-white", sub: "text-[#FEE2E2]", btnPrimary: "bg-[#FFFBF2] text-[#1C1917]", iconBg: "bg-[#FFFBF2] text-[#B91C1C]", icon: Coffee, img: "/images/lassi-gulab-jamun.jpg" },
  { bg: "bg-[#15803D]", text: "text-white", sub: "text-[#DCFCE7]", btnPrimary: "bg-[#FFFBF2] text-[#1C1917]", iconBg: "bg-[#FFFBF2] text-[#15803D]", icon: Users, img: "/images/thali-spread.jpg" },
  { bg: "bg-[#F5B841]", text: "text-[#1C1917]", sub: "text-[#78350F]", btnPrimary: "bg-[#FFFBF2] text-[#1C1917]", iconBg: "bg-[#1C1917] text-[#F5B841]", icon: PartyPopper, img: "/images/terrace-party.jpg" },
  { bg: "bg-[#7F1D1D]", text: "text-white", sub: "text-[#FECACA]", btnPrimary: "bg-[#FFFBF2] text-[#1C1917]", iconBg: "bg-[#FFFBF2] text-[#7F1D1D]", icon: Briefcase, img: "/images/hero-dining-hall.jpg" },
  { bg: "bg-[#166534]", text: "text-white", sub: "text-[#DCFCE7]", btnPrimary: "bg-[#FFFBF2] text-[#1C1917]", iconBg: "bg-[#FFFBF2] text-[#166534]", icon: GraduationCap, img: "/images/veg-biryani.jpg" },
];

export default function RestaurantHomePage() {
  return (
    <div className="w-full">
      {/* 1. Sunburst Orange Retro Hero (seamless under transparent sticky top header) */}
      <section className="bg-sunburst-orange relative -mt-[68px] overflow-hidden border-b-2 border-[#1C1917] pt-[68px] text-white">
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-10 px-4 py-10 md:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-14">
          {/* Left Giant Stacked Brand + Hindi Tagline + Stacked CTAs */}
          <div className="space-y-4 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#1C1917] bg-[#FFFBF2] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.04em] text-[#15803D] retro-shadow-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-[#15803D]" aria-hidden="true" />
              {config.dietaryBadge}
            </span>

            <h1 className="font-heading text-[56px] font-black uppercase leading-[50px] tracking-[-0.03em] text-white retro-display-shadow sm:text-[78px] sm:leading-[70px] lg:text-[90px] lg:leading-[80px]">
              ZAIKA
              <br />
              KITCHEN
            </h1>

            <p className="text-[13px] font-bold uppercase tracking-[0.04em] text-white/95">
              Sample pure-veg family restaurant · Powered by {config.poweredBy.label}
            </p>

            <p className="text-[22px] font-extrabold text-[#FEF08A] drop-shadow-[1px_2px_0_#1C1917] sm:text-[26px]">
              {config.hindiTagline}
            </p>

            <p className="max-w-[44ch] text-[14px] font-medium leading-[22px] text-white/95 sm:text-[15px]">
              {config.englishTagline} Order straight from our kitchen at exact dine-in prices, or reserve a family booth in seconds.
            </p>

            {/* Stacked Retro White Pill CTAs with Inline Helper Lines */}
            <div className="flex flex-col gap-3 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/menu"
                  className="inline-flex min-h-[44px] min-w-[205px] items-center justify-center gap-2 rounded-full border-2 border-[#1C1917] bg-[#FFFBF2] px-6 text-[13px] font-black uppercase tracking-[0.03em] text-[#1C1917] retro-shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <Utensils className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>See Full Menu</span>
                </Link>
                <span className="font-mono text-[11px] font-semibold text-[#FEF08A]">
                  32 pure-veg dishes · Jain options
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/book"
                  className="inline-flex min-h-[44px] min-w-[205px] items-center justify-center gap-2 rounded-full border-2 border-[#1C1917] bg-[#FFFBF2] px-6 text-[13px] font-black uppercase tracking-[0.03em] text-[#1C1917] retro-shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Book a Table</span>
                </Link>
                <span className="font-mono text-[11px] font-semibold text-white/90">
                  AC Hall · Garden Deck · Ground Floor
                </span>
              </div>
            </div>
          </div>

          {/* Right Circular Centerpiece + 4 Captioned Tilted Polaroids */}
          <div className="relative mx-auto flex min-h-[340px] w-full max-w-[520px] items-center justify-center sm:min-h-[430px] lg:col-span-6">
            {/* Large White-Bordered Circular Centerpiece Photo */}
            <div className="relative z-10 aspect-square w-[68%] overflow-hidden rounded-full border-[6px] border-[#FFFBF2] bg-white retro-shadow-lg">
              <Image
                src="/images/paneer-makhani.jpg"
                alt="Paneer Makhani with garlic naan (sample demo photo)"
                fill
                priority
                sizes="(max-width: 768px) 280px, 380px"
                className="object-cover"
              />
            </div>

            {/* Tilted Marigold Bestseller Pill overlapping circle */}
            <span className="absolute right-[18%] top-[54%] z-30 -rotate-6 rounded-full border-2 border-[#1C1917] bg-[#F5B841] px-3 py-1 font-mono text-[10px] font-black uppercase tracking-[0.05em] text-[#1C1917] retro-shadow-sm">
              Bestseller
            </span>

            {/* 4 Tilted Corner Polaroids with Crisp White Caption Strips */}
            <div className="absolute left-0 top-3 z-20 w-[29%] -rotate-12 rounded-[14px] border-2 border-[#1C1917] bg-[#FFFBF2] p-1.5 pb-2 retro-shadow-sm">
              <div className="relative aspect-square overflow-hidden rounded-[9px]">
                <Image src="/images/paneer-tikka.jpg" alt="Paneer Tikka" fill sizes="130px" className="object-cover" />
              </div>
              <p className="mt-1.5 text-center font-heading text-[9px] font-black uppercase tracking-[0.03em] text-[#1C1917]">
                Paneer Tikka
              </p>
            </div>
            <div className="absolute right-0 top-1 z-20 w-[28%] rotate-12 rounded-[14px] border-2 border-[#1C1917] bg-[#FFFBF2] p-1.5 pb-2 retro-shadow-sm">
              <div className="relative aspect-square overflow-hidden rounded-[9px]">
                <Image src="/images/veg-biryani.jpg" alt="Veg Biryani" fill sizes="130px" className="object-cover" />
              </div>
              <p className="mt-1.5 text-center font-heading text-[9px] font-black uppercase tracking-[0.03em] text-[#1C1917]">
                Veg Biryani
              </p>
            </div>
            <div className="absolute bottom-1 left-2 z-20 w-[28%] rotate-6 rounded-[14px] border-2 border-[#1C1917] bg-[#FFFBF2] p-1.5 pb-2 retro-shadow-sm">
              <div className="relative aspect-square overflow-hidden rounded-[9px]">
                <Image src="/images/dal-makhani.jpg" alt="Dal Makhani" fill sizes="130px" className="object-cover" />
              </div>
              <p className="mt-1.5 text-center font-heading text-[9px] font-black uppercase tracking-[0.03em] text-[#1C1917]">
                Dal Makhani
              </p>
            </div>
            <div className="absolute bottom-0 right-1 z-20 w-[28%] -rotate-6 rounded-[14px] border-2 border-[#1C1917] bg-[#FFFBF2] p-1.5 pb-2 retro-shadow-sm">
              <div className="relative aspect-square overflow-hidden rounded-[9px]">
                <Image src="/images/gulab-jamun.jpg" alt="Gulab Jamun" fill sizes="130px" className="object-cover" />
              </div>
              <p className="mt-1.5 text-center font-heading text-[9px] font-black uppercase tracking-[0.03em] text-[#1C1917]">
                Gulab Jamun
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Chili Red Scrolling Marquee Ribbon + Striped Awning */}
      <div className="overflow-hidden bg-[#991B1B] py-2.5 text-[#FFFBF2]">
        <div className="animate-marquee font-heading text-[13px] font-black uppercase tracking-[0.08em]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="mx-5 inline-flex items-center gap-3 whitespace-nowrap">
              <Sparkles className="h-3.5 w-3.5 text-[#F5B841]" aria-hidden="true" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="bg-awning-stripe" aria-hidden="true" />

      {/* 3. Warm Cream "DESI SWAAD, FAMILY WALA VIBE" */}
      <section className="w-full bg-[#F7EEDB] py-16 lg:py-20">
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 px-4 md:px-6 lg:grid-cols-12 lg:px-8">
          <div className="relative lg:col-span-6">
            <div className="relative -rotate-1 overflow-hidden rounded-[20px] border-[3px] border-[#1C1917] bg-white p-2 retro-shadow-lg">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[14px]">
                <Image
                  src="/images/hero-dining-hall.jpg"
                  alt="Warmly lit pure veg family dining hall"
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
            </div>
            <span className="absolute -left-2 -top-3 -rotate-6 rounded-full border-2 border-[#1C1917] bg-[#F5B841] px-3 py-1 font-mono text-[11px] font-black uppercase text-[#1C1917] retro-shadow-sm">
              100% Pure Veg
            </span>
            <span className="absolute -bottom-3 right-3 rotate-3 rounded-full border-2 border-[#1C1917] bg-[#F5B841] px-3.5 py-1 font-mono text-[11px] font-black uppercase text-[#1C1917] retro-shadow-sm">
              Family Booths &amp; Garden
            </span>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="space-y-2">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#B84214]">
                About {config.name}
              </p>
              <h2 className="font-heading text-[32px] font-black uppercase leading-[34px] tracking-[-0.02em] text-[#1C1917] sm:text-[42px] sm:leading-[44px]">
                Desi swaad, family wala vibe
              </h2>
              <p className="text-[15px] font-bold text-[#B84214]">{config.hindiTagline}</p>
              <p className="text-[15px] leading-[24px] text-[#44403C]">
                From slow-simmered 16-hour Dal Makhani to twinkling evening garden tables, this sample storefront shows how local Indian restaurants blend genuine warmth with effortless digital menus and bookings.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {VIBE_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-[14px] border-2 border-[#1C1917] bg-[#FFFBF2] p-4 retro-shadow-sm space-y-2"
                  >
                    <span className={cn("inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#1C1917]/20", card.tone)}>
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-[14px] font-black uppercase text-[#1C1917]">
                      {card.title}
                    </h3>
                    <p className="text-[12px] leading-[18px] text-[#57534E]">{card.note}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE SCROLL-DRIVEN THALI ("Scroll to fill the plate." -> "Thali taiyaar hai.") */}
      <ScrollThaliSection />

      {/* 5. "ALL KINDS OF DISHES. ALL PURE VEG." 2-Row Pill Bar + 2-Card Spotlight */}
      <DishShowcaseSection />

      {/* 6. Bold Leaf-Green "GARDEN DINING, DESI STYLE" 3-Column Bento Gallery + 5 Portrait Reels */}
      <section id="ambience" className="bg-sunburst-green scroll-mt-20 border-t-2 border-[#1C1917] py-16 text-white lg:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#FEF08A]">
              Two Decks + Senior-Friendly Ground Floor
            </p>
            <h2 className="font-heading text-[30px] font-black uppercase leading-[34px] tracking-[-0.02em] retro-display-shadow sm:text-[42px]">
              Garden dining, desi style
            </h2>
            <p className="text-[14px] font-semibold text-[#FEF08A]">
              खुला आसमान, हल्की रोशनी और अपनों की हंसी
            </p>
          </div>

          {/* Exact 3-Column Bento: Left 6 + Middle 3 Tall + Right 3 Stacked (2) */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:h-[400px]">
            <div className="relative min-h-[260px] overflow-hidden rounded-[18px] border-[3px] border-[#FFFBF2] retro-shadow md:col-span-6 md:min-h-0">
              <Image src="/images/garden-deck.jpg" alt="Evening garden deck courtyard" fill sizes="(max-width: 768px) 100vw, 620px" className="object-cover" />
              <span className="absolute bottom-3 left-3 rounded-full border-2 border-[#1C1917] bg-[#1C1917]/80 px-3 py-1 font-mono text-[10px] font-black uppercase text-white">
                Twinkling Garden Deck
              </span>
            </div>

            <div className="relative min-h-[260px] overflow-hidden rounded-[18px] border-[3px] border-[#FFFBF2] retro-shadow md:col-span-3 md:min-h-0">
              <Image src="/images/terrace-party.jpg" alt="Sunset rooftop terrace deck" fill sizes="(max-width: 768px) 100vw, 310px" className="object-cover" />
              <span className="absolute bottom-3 left-3 rounded-full border-2 border-[#1C1917] bg-[#1C1917]/80 px-3 py-1 font-mono text-[10px] font-black uppercase text-white">
                Terrace Sunset
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 md:col-span-3 md:grid-cols-1 md:grid-rows-2">
              <div className="relative min-h-[150px] overflow-hidden rounded-[18px] border-[3px] border-[#FFFBF2] retro-shadow md:min-h-0">
                <Image src="/images/hero-dining-hall.jpg" alt="AC Family Hall" fill sizes="(max-width: 768px) 50vw, 310px" className="object-cover" />
                <span className="absolute bottom-2.5 left-2.5 rounded-full border border-white/40 bg-[#1C1917]/80 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                  AC Family Hall
                </span>
              </div>
              <div className="relative min-h-[150px] overflow-hidden rounded-[18px] border-[3px] border-[#FFFBF2] retro-shadow md:min-h-0">
                <Image src="/images/evening-entrance.jpg" alt="Evening illuminated restaurant entrance" fill sizes="(max-width: 768px) 50vw, 310px" className="object-cover" />
                <span className="absolute bottom-2.5 left-2.5 rounded-full border border-white/40 bg-[#1C1917]/80 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                  Warm Entrance
                </span>
              </div>
            </div>
          </div>

          {/* "TAKE A QUICK TOUR" — Full-width 5 portrait reel tiles */}
          <div id="gallery" className="scroll-mt-24 space-y-4">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-heading text-[20px] font-black uppercase tracking-[0.02em] text-white">
                  Take a quick tour
                </p>
                <p className="text-[12px] text-[#DCFCE7]">
                  Representative sample dishes &amp; ambience snapshots
                </p>
              </div>
              <Link
                href="/menu"
                className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#FEF08A] hover:underline whitespace-nowrap"
              >
                View all →
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {TOUR_TILES.map((tile) => (
                <Link
                  key={tile.label}
                  href="/menu"
                  className="group relative aspect-[9/14] overflow-hidden rounded-[16px] border-[3px] border-[#FFFBF2] retro-shadow-sm"
                >
                  <Image
                    src={tile.src}
                    alt={`${tile.label} (representative demo photo)`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 240px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full border border-[#1C1917] bg-[#B91C1C] px-2.5 py-0.5 font-mono text-[9px] font-black uppercase tracking-[0.05em] text-white">
                    {tile.tag}
                  </span>
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3 font-heading text-[12px] font-bold text-white">
                    {tile.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      <div className="bg-awning-stripe" aria-hidden="true" />

      {/* 7. Bold Color-Blocked "PARTY? HUM HAIN NA!" Stacked Poster Cards */}
      <section className="w-full bg-[#F7EEDB] py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-4 md:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#B84214]">
              Celebration Packages · Pure Veg
            </p>
            <h2 className="font-heading text-[32px] font-black uppercase leading-[36px] tracking-[-0.02em] text-[#1C1917] sm:text-[44px]">
              Party? Hum hain na!
            </h2>
            <p className="text-[14px] font-bold text-[#B84214]">
              हर ख़ुशी के लिए गरमा-गरम, भरोसेमंद मेज़बानी
            </p>
          </div>

          <div className="space-y-6">
            {PARTY_PACKAGES.map((pkg, idx) => {
              const theme = PARTY_CARD_THEMES[idx % PARTY_CARD_THEMES.length]!;
              const Icon = theme.icon;
              return (
                <article
                  key={pkg.slug}
                  className={cn(
                    "grid grid-cols-1 overflow-hidden rounded-[22px] border-[3px] border-[#1C1917] retro-shadow-lg md:grid-cols-12",
                    theme.bg,
                    theme.text,
                  )}
                >
                  <div className="flex flex-col justify-between gap-5 p-6 sm:p-8 md:col-span-6">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={cn(
                            "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#1C1917] retro-shadow-sm",
                            theme.iconBg,
                          )}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="inline-flex items-center rounded-full border border-current/35 px-3 py-1 font-mono text-[11px] font-bold tabular-nums">
                          {pkg.minGuests}–{pkg.maxGuests} GUESTS · FROM {formatInr(pkg.perHeadPaise)}/HEAD*
                        </span>
                      </div>
                      <h3 className="font-heading text-[28px] font-black uppercase leading-[30px] sm:text-[34px] sm:leading-[36px]">
                        {pkg.title}
                      </h3>
                      <p className={cn("text-[14px] font-bold", theme.sub)}>{pkg.hindiSubtitle}</p>
                      <p className="text-[14px] leading-[21px] opacity-95">{pkg.summary}</p>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      <Link
                        href="/book"
                        className={cn(
                          "inline-flex min-h-[42px] items-center rounded-full border-2 border-[#1C1917] px-5 text-[12px] font-black uppercase tracking-[0.03em] retro-shadow-sm",
                          theme.btnPrimary,
                        )}
                      >
                        Book Now
                      </Link>
                      <Link
                        href={`/parties/${pkg.slug}`}
                        className="inline-flex min-h-[42px] items-center rounded-full border-2 border-current px-5 text-[12px] font-bold uppercase tracking-[0.03em]"
                      >
                        View Spread →
                      </Link>
                    </div>
                  </div>
                  <div className="relative min-h-[220px] border-t-[3px] border-[#1C1917] md:col-span-6 md:min-h-[260px] md:border-l-[3px] md:border-t-0">
                    <Image
                      src={theme.img}
                      alt={`${pkg.title} sample restaurant spread`}
                      fill
                      sizes="(max-width: 768px) 100vw, 560px"
                      className="object-cover"
                    />
                  </div>
                </article>
              );
            })}
          </div>
          <p className="text-center text-[12px] text-[#57534E]">
            *Sample per-head estimates for demo showcase only (5% GST extra on live venue invoices).
          </p>

          {/* 8. Multicolored Staggered Brick Mural "BOOK A TABLE" Split Card */}
          <div className="grid grid-cols-1 overflow-hidden rounded-[22px] border-[3px] border-[#1C1917] bg-[#FFFFFF] retro-shadow-lg md:grid-cols-12">
            <div className="bg-warm-brick relative flex flex-col justify-center gap-2.5 p-8 text-white md:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#2C1810]/60 via-[#2C1810]/45 to-[#2C1810]/60"
              />
              <h2 className="relative font-heading text-[32px] font-black uppercase leading-[34px] retro-display-shadow">
                Book a table
              </h2>
              <p className="relative text-[14px] font-bold text-[#FEF08A] drop-shadow-[1px_1px_0_#1C1917]">
                टेबल पहले से बुक करें
              </p>
              <p className="relative text-[13px] font-semibold leading-[19px] text-[#FFFBF2] drop-shadow-[1px_1px_0_#1C1917]">
                Reserve AC Hall, Garden Deck, or Ground Floor booths in seconds.
              </p>
            </div>
            <div className="flex flex-col items-center justify-center gap-3 p-8 text-center md:col-span-7">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] border-2 border-[#1C1917] bg-[#FFF0E6] text-[#EA580C] retro-shadow-sm">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="font-heading text-[19px] font-black uppercase text-[#1C1917]">
                Book Online or By Phone (Demo)
              </p>
              <p className="max-w-[40ch] text-[13px] text-[#57534E]">
                Includes an interactive Peak-Festival Pause toggle demonstrating the phone fallback pattern ({config.contact.phoneDisplay}).
              </p>
              <Link
                href="/book"
                className="marigold-glow mt-1 inline-flex min-h-[46px] items-center gap-2 rounded-full border-2 border-[#1C1917] bg-[#F5B841] px-7 text-[14px] font-black uppercase text-[#1C1917]"
              >
                <span>Reserve Table</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Deep Espresso Sunburst "VISIT ZAIKA" */}
      <section className="bg-sunburst-dark border-t-2 border-[#1C1917] py-16 text-[#FFFBF2]">
        <div className="mx-auto w-full max-w-[1120px] px-4 md:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-1.5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#F5B841]">
              Sample Demo Location
            </p>
            <h2 className="font-heading text-[32px] font-black uppercase sm:text-[42px]">
              Visit {config.name}
            </h2>
            <p className="text-[14px] font-semibold text-[#FDE68A]">
              परिवार के साथ पधारें — गरमा-गरम खाना इंतज़ार में है
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
            <div className="space-y-3 md:col-span-5">
              <div className="flex items-start gap-3 rounded-[14px] border border-white/15 bg-white/10 p-4">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#EA580C] text-white">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase text-[#FDE68A]">Address</p>
                  <p className="text-[13px] leading-[19px] text-[#E7E5E4]">{config.contact.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-[14px] border border-white/15 bg-white/10 p-4">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#EA580C] text-white">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase text-[#FDE68A]">Phone</p>
                  <p className="font-mono text-[13px] text-[#E7E5E4]">{config.contact.phoneDisplay}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-[14px] border border-white/15 bg-white/10 p-4">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#EA580C] text-white">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase text-[#FDE68A]">Sample Hours</p>
                  <p className="text-[13px] text-[#E7E5E4]">Mon–Thu 12–10:30 PM · Fri–Sun 12–11:30 PM</p>
                </div>
              </div>
              <Link
                href="/visit"
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border-2 border-[#1C1917] bg-[#F5B841] text-[13px] font-black uppercase text-[#1C1917] retro-shadow-sm"
              >
                Get Directions &amp; Access →
              </Link>
            </div>

            <div className="relative overflow-hidden rounded-[18px] border-[3px] border-[#F5B841]/80 aspect-[16/10] md:col-span-7">
              <Image
                src="/images/evening-entrance.jpg"
                alt="Warm glowing Indian pure-veg restaurant entrance at dusk (sample demo photo)"
                fill
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-5 space-y-2">
                <p className="font-heading text-[20px] font-black uppercase leading-tight text-white">
                  Look for the warm lights
                </p>
                <p className="font-mono text-[11px] text-[#FDE68A]">
                  Fictional Demo Showcase · {config.contact.landmark}
                </p>
                <span className="inline-block rounded-full border border-[#1C1917] bg-[#F5B841] px-2.5 py-0.5 font-mono text-[10px] font-black uppercase text-[#1C1917]">
                  Sample Demo
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
