import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Calculator,
  CalendarCheck,
  ChefHat,
  CreditCard,
  Flame,
  HeartHandshake,
  LayoutGrid,
  Layers,
  Lock,
  Phone,
  ReceiptIndianRupee,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wallet,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { FAIR_COMPARISON_ROWS, TRUST_PILLARS } from "@/data/modules";
import { HOMEPAGE_FAQS } from "@/data/faqs";
import {
  ComparisonTable,
  FaqAccordion,
} from "@/components/ui";
import { HeroLiveTableSyncWidget } from "@/components/demo/HeroLiveTableSyncWidget";
import { SandboxLazyLoader } from "@/components/demo/SandboxLazyLoader";
import { ScrollTableSyncThali } from "@/components/sections/ScrollTableSyncThali";
import { ReadinessBoardSection } from "@/components/sections/ReadinessBoardSection";
import { FormatFitSelector } from "@/components/sections/FormatFitSelector";
import { PricingPreviewSection } from "@/components/sections/PricingPreviewSection";
import { cn, withBasePath } from "@/lib/utils";

export const metadata: Metadata = {
  title: `${siteConfig.brandName} — Calm Operating System for Indian Dine-In Restaurants`,
  description:
    "Unite live table floor maps, station-wise Kitchen Display, waiter apps, optional zero-login QR ordering, and GST billing on hardware you already own.",
};

const MARQUEE_ITEMS = [
  "0% Dine-In Commission",
  "Station-Wise Dark KDS",
  "Optional Zero-Login QR",
  "Integer-Paise GST Billing",
  "No Forced Guest Phone",
  "BYOD Phones & Tablets",
  "Early-Access Pilot Open",
] as const;

const FRICTION_CARDS = [
  {
    icon: Flame,
    tone: "bg-[#15803D] text-white",
    title: "Missed KOTs & Modifiers",
    before: "Handwritten slips lose 'no onion, less spicy' notes across stations.",
    after: "Auto-splits to Tandoor, Curry & Drinks with bold allergen callouts.",
  },
  {
    icon: Smartphone,
    tone: "bg-[#166534] text-white",
    title: "Waiters Stuck Running Menus",
    before: "Guests wave across the hall for water, extra rotis, or the check.",
    after: "Optional zero-login QR ordering co-exists with 3-tap captain entry.",
  },
  {
    icon: Calculator,
    tone: "bg-[#EA580C] text-white",
    title: "Slow Group Checkouts",
    before: "Staff waste 10 minutes manually splitting UPI and cash at peak rush.",
    after: "Exact integer-paise CGST/SGST bills with equal or mixed splits.",
  },
  {
    icon: Wallet,
    tone: "bg-[#B91C1C] text-white",
    title: "Bundle Traps & Weak Support",
    before: "Legacy stacks lock KDS and QR behind extra paid add-on bundles.",
    after: "One clean dine-in plan, transparent 18% GST, founder-led onboarding.",
  },
] as const;

const SURFACE_POSTERS = [
  {
    id: "qr-waiter",
    bg: "bg-[#EA580C]",
    text: "text-white",
    sub: "text-[#FEF08A]",
    btnBg: "bg-[#FFFBF2] text-[#171717]",
    iconBg: "bg-[#FFFBF2] text-[#EA580C]",
    icon: Smartphone,
    badge: "CORE MVP · PHASE 1",
    title: "QR Ordering & Waiter App",
    hindi: "बिना लॉगिन के आसान ऑर्डरिंग",
    summary:
      "Optional zero-login guest menu with FSSAI Veg/Non-Veg/Egg/Jain tags alongside a 3-tap captain app for printed-menu diners.",
    ctaHref: "/demo",
    ctaLabel: "Try QR & Waiter",
    moreHref: "/product",
    img: "/images/sample/paneer-makhani.jpg",
    alt: "Illustrative Paneer Makhani dish photo for QR ordering simulation",
  },
  {
    id: "station-kds",
    bg: "bg-[#B91C1C]",
    text: "text-white",
    sub: "text-[#FEE2E2]",
    btnBg: "bg-[#FFFBF2] text-[#171717]",
    iconBg: "bg-[#FFFBF2] text-[#B91C1C]",
    icon: ChefHat,
    badge: "CORE MVP · PHASE 1",
    title: "Station-Wise Dark KDS",
    hindi: "हर स्टेशन का साफ़, तेज़ डिस्प्ले",
    summary:
      "High-contrast #0C0D10 dark kitchen screens splitting Tandoor, Curry, and Drinks with SLA timers, 52px buttons, and instant 86 Sold Out sync.",
    ctaHref: "/demo",
    ctaLabel: "Open Dark KDS",
    moreHref: "/product",
    img: "/images/sample/paneer-tikka.jpg",
    alt: "Illustrative Paneer Tikka dish routed to Tandoor KDS station",
  },
  {
    id: "gst-pos",
    bg: "bg-[#15803D]",
    text: "text-white",
    sub: "text-[#DCFCE7]",
    btnBg: "bg-[#FFFBF2] text-[#171717]",
    iconBg: "bg-[#FFFBF2] text-[#15803D]",
    icon: ReceiptIndianRupee,
    badge: "CORE MVP · PHASE 1",
    title: "GST Billing & Split POS",
    hindi: "पक्का हिसाब, बिना झंझट",
    summary:
      "Integer-paise 5% standalone or 18% hotel CGST/SGST math, proportional discounts with Manager PIN (>10%), mixed UPI+Cash splits, and 80mm thermal receipts.",
    ctaHref: "/demo",
    ctaLabel: "Try GST POS",
    moreHref: "/pricing",
    img: "/images/sample/thali-spread.jpg",
    alt: "Illustrative family thali spread representing merged table billing",
  },
  {
    id: "floor-map",
    bg: "bg-[#F5B841]",
    text: "text-[#171717]",
    sub: "text-[#78350F]",
    btnBg: "bg-[#FFFBF2] text-[#171717]",
    iconBg: "bg-[#171717] text-[#F5B841]",
    icon: LayoutGrid,
    badge: "CORE MVP · PHASE 1",
    title: "Live Table Floor Map",
    hindi: "पूरा हॉल एक नज़र में",
    summary:
      "Track Main Hall and Garden Deck table statuses, respond to Water/Bill requests, transfer T5 → T8, and mark tables clean in one tap.",
    ctaHref: "/demo",
    ctaLabel: "View Floor Map",
    moreHref: "/product",
    img: "/images/sample/garden-deck.jpg",
    alt: "Illustrative twilight garden dining deck represented in floor map zones",
  },
  {
    id: "analytics-crm",
    bg: "bg-[#7F1D1D]",
    text: "text-white",
    sub: "text-[#FECACA]",
    btnBg: "bg-[#FFFBF2] text-[#171717]",
    iconBg: "bg-[#FFFBF2] text-[#7F1D1D]",
    icon: BarChart3,
    badge: "PHASE 1 TODAY · PHASE 2 DEEP",
    title: "Analytics & DPDP CRM",
    hindi: "सही डेटा, पूरी प्राइवेसी",
    summary:
      "Live today KPIs, payment mix, void audit log, and GSTR-1 CSV preview today — plus consent-timestamped loyalty and WhatsApp India rates in Phase 2/3.",
    ctaHref: "/demo",
    ctaLabel: "View Analytics",
    moreHref: "/privacy",
    img: "/images/sample/hero-dining-hall.jpg",
    alt: "Illustrative warm dining hall representing daily restaurant operations pulse",
  },
  {
    id: "inventory-agg",
    bg: "bg-[#166534]",
    text: "text-white",
    sub: "text-[#DCFCE7]",
    btnBg: "bg-[#FFFBF2] text-[#171717]",
    iconBg: "bg-[#FFFBF2] text-[#166534]",
    icon: Boxes,
    badge: "ROADMAP · PHASE 4",
    title: "Inventory & Aggregators",
    hindi: "आने वाले फ़ीचर्स — पूरी ईमानदारी के साथ",
    summary:
      "ABC recipe auto-deduction and direct Swiggy/Zomato aggregator sync sit honestly on our Phase 4+ roadmap — never claimed as live today.",
    ctaHref: "/about",
    ctaLabel: "View Roadmap",
    moreHref: "/for-restaurants",
    img: "/images/sample/veg-biryani.jpg",
    alt: "Illustrative biryani pot representing future recipe costing and inventory",
  },
] as const;

const SURFACE_REELS = [
  { src: "/images/sample/paneer-tikka.jpg", tag: "PHASE 1", label: "Tandoor KDS" },
  { src: "/images/sample/garden-deck.jpg", tag: "PHASE 1", label: "Floor Zones" },
  { src: "/images/sample/paneer-makhani.jpg", tag: "PHASE 1", label: "Zero-Login QR" },
  { src: "/images/sample/dal-makhani.jpg", tag: "PHASE 2", label: "DPDP Loyalty" },
  { src: "/images/sample/gulab-jamun.jpg", tag: "PHASE 4", label: "Recipe Costing" },
] as const;

const TRUST_ICONS = [Layers, Lock, Calculator, ShieldCheck] as const;

export default function HomePage() {
  return (
    <div className="w-full bg-[#F7EEDB]">
      {/* 1. Bold Sunburst Orange Retro Hero (seamless under transparent sticky top header) */}
      <section
        id="sec-hero"
        aria-labelledby="hero-heading"
        className="bg-sunburst-orange relative -mt-[60px] lg:-mt-[68px] overflow-hidden border-b-2 border-[#171717] pt-[60px] lg:pt-[68px] text-white"
      >
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-10 px-4 py-10 md:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-14">
          {/* Left Giant Stacked Brand + Hindi Tagline + Stacked White Pill CTAs */}
          <div className="space-y-4 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#171717] bg-[#FFFBF2] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.04em] text-[#15803D] retro-shadow-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-[#15803D]" aria-hidden="true" />
              Early-Access Pilot Open · 0% Commission
            </span>

            <h1
              id="hero-heading"
              className="font-heading text-[50px] font-black uppercase leading-[48px] tracking-[-0.03em] text-white retro-display-shadow sm:text-[72px] sm:leading-[66px] lg:text-[82px] lg:leading-[74px]"
            >
              {siteConfig.brandName}
              <br />
              <span className="text-[36px] sm:text-[52px] lg:text-[58px] text-[#FEF08A]">
                DINE-IN OS
              </span>
            </h1>

            <p className="text-[20px] font-extrabold text-[#FEF08A] drop-shadow-[1px_2px_0_#171717] sm:text-[24px]">
              भीड़ ज़्यादा, तनाव कम — शांत रेस्टोरेंट ऑपरेशन
            </p>

            <p className="max-w-[46ch] text-[14px] font-medium leading-[22px] text-white/95 sm:text-[15px]">
              One calm operating system uniting live table floor maps, station-wise Kitchen Display, waiter apps, optional zero-login QR ordering, and GST billing on devices you already own.
            </p>

            {/* Stacked Retro White Pill CTAs with Inline Helper Lines */}
            <div className="flex flex-col gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#sec-simulator"
                  className="inline-flex min-h-[46px] min-w-[220px] items-center justify-center gap-2 rounded-full border-2 border-[#171717] bg-[#FFFBF2] px-6 text-[13px] font-black uppercase tracking-[0.03em] text-[#171717] retro-shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <span>Explore Live Demo</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
                <span className="font-mono text-[11px] font-semibold text-[#FEF08A]">
                  8 synced modules · No signup gate
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contact?intent=demo"
                  className="inline-flex min-h-[46px] min-w-[220px] items-center justify-center gap-2 rounded-full border-2 border-[#171717] bg-[#F5B841] px-6 text-[13px] font-black uppercase tracking-[0.03em] text-[#171717] retro-shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Book 15-Min Demo</span>
                </Link>
                <span className="font-mono text-[11px] font-semibold text-white/95">
                  No forced guest login · No bundle traps
                </span>
              </div>
            </div>
          </div>

          {/* Right Live Table 05 Interactive Sync Widget inside Retro Frame */}
          <div className="relative lg:col-span-6">
            <HeroLiveTableSyncWidget />
          </div>
        </div>
      </section>

      {/* 2. Chili-Red Scrolling Marquee + Striped Awning */}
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

      {/* 3. Warm Cream Story + 4 Friction Cards ("SATURDAYS, MINUS THE CHAOS") */}
      <section
        id="sec-problems"
        aria-labelledby="problems-heading"
        className="w-full bg-[#F7EEDB] py-16 lg:py-20"
      >
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 px-4 md:px-6 lg:grid-cols-12 lg:px-8">
          <div className="relative lg:col-span-6">
            <div className="relative -rotate-1 overflow-hidden rounded-[20px] border-[3px] border-[#171717] bg-white p-2 retro-shadow-lg">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[14px]">
                <Image
                  src={withBasePath("/images/sample/hero-dining-hall.jpg")}
                  alt="Illustrative warm Indian casual dining room during evening service"
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
            </div>
            <span className="absolute -left-2 -top-3 -rotate-6 rounded-full border-2 border-[#171717] bg-[#F5B841] px-3 py-1 font-mono text-[11px] font-black uppercase text-[#171717] retro-shadow-sm">
              Zero Commission
            </span>
            <span className="absolute -bottom-3 right-3 rotate-3 rounded-full border-2 border-[#171717] bg-[#FFFBF2] px-3.5 py-1 font-mono text-[10px] font-black uppercase text-[#15803D] retro-shadow-sm">
              Human-First Dine-In
            </span>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="space-y-2">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#B84214]">
                The Real Dine-In Friction
              </p>
              <h2
                id="problems-heading"
                className="font-heading text-[30px] font-black uppercase leading-[34px] tracking-[-0.02em] text-[#171717] sm:text-[40px] sm:leading-[42px]"
              >
                Saturday 8:30 PM shouldn&apos;t feel like firefighting.
              </h2>
              <p className="text-[15px] leading-[23px] text-[#44403C]">
                Most Indian dine-in rooms juggle scribbled KOTs, overwhelmed captains, and slow group bill splits. {siteConfig.brandName} brings every station onto one calm screen.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {FRICTION_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-[14px] border-2 border-[#171717] bg-[#FFFBF2] p-4 retro-shadow-sm space-y-2"
                  >
                    <span className={cn("inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#171717]/20", card.tone)}>
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-[14px] font-black uppercase text-[#171717]">
                      {card.title}
                    </h3>
                    <p className="text-[12px] leading-[17px] text-[#57534E]">
                      {card.after}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE SCROLL-DRIVEN THALI ("Scroll to serve Table 05." -> "Table 05 taiyaar hai.") */}
      <ScrollTableSyncThali />

      {/* 5. Cross-Synchronized 8-Module Interactive Simulator */}
      <section
        id="sec-simulator"
        aria-labelledby="simulator-heading"
        className="w-full bg-[#F7EEDB] py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8 space-y-8">
          <div className="mx-auto max-w-[70ch] text-center space-y-2.5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#B84214]">
              Cross-Synchronized Sandbox · No Email Gate
            </p>
            <h2
              id="simulator-heading"
              className="font-heading text-[30px] font-black uppercase leading-[34px] tracking-[-0.02em] text-[#171717] sm:text-[42px] sm:leading-[44px]"
            >
              Click through all 8 live modules.
            </h2>
            <p className="text-[14px] leading-[22px] text-[#525252] sm:text-[15px]">
              Place a custom order on Table 05, fire it on the dark-mode KDS, toggle 86 Sold Out, and settle the 5% GST bill — all sample data for fictional &ldquo;Zaika Spice Kitchen&rdquo;.
            </p>
          </div>

          <div className="overflow-hidden rounded-[22px] border-[3px] border-[#171717] bg-white retro-shadow-lg p-1 sm:p-2">
            <SandboxLazyLoader initialTab="pos" />
          </div>

          <div className="flex flex-col gap-3 rounded-[16px] border-2 border-[#171717] bg-[#FFF3ED] p-5 sm:flex-row sm:items-center sm:justify-between retro-shadow-sm">
            <div className="flex items-start gap-3">
              <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-[#C94A16]" aria-hidden="true" />
              <p className="text-[13px] leading-[20px] text-[#171717]">
                <strong className="font-bold">Human-First Guarantee: </strong>
                QR ordering is always optional — never forced. Printed menus and the 3-tap Waiter App stay co-equal workflows, with zero forced guest phone logins.
              </p>
            </div>
            <Link
              href="/demo"
              className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-full border-2 border-[#171717] bg-[#EA580C] px-5 text-[12px] font-black uppercase text-white retro-shadow-sm"
            >
              <span>Open Fullscreen</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Leaf-Green "BUILT FOR LIVELY DINING ROOMS" Bento + 5 Vertical Reels + Format Selector */}
      <section
        id="sec-formats"
        aria-labelledby="formats-heading"
        className="bg-sunburst-green scroll-mt-20 border-t-2 border-[#171717] py-16 text-white lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#FEF08A]">
              Honest Fit By Restaurant Format
            </p>
            <h2
              id="formats-heading"
              className="font-heading text-[30px] font-black uppercase leading-[34px] tracking-[-0.02em] retro-display-shadow sm:text-[42px]"
            >
              Built for lively Indian dine-in rooms
            </h2>
            <p className="text-[14px] font-semibold text-[#FEF08A]">
              हर रेस्टोरेंट के लिए शांत, भरोसेमंद सिस्टम
            </p>
          </div>

          {/* 3-Column Bento Grid matching reference */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:h-[380px]">
            <div className="relative min-h-[250px] overflow-hidden rounded-[18px] border-[3px] border-[#FFFBF2] retro-shadow md:col-span-6 md:min-h-0">
              <Image
                src={withBasePath("/images/sample/garden-deck.jpg")}
                alt="Illustrative casual dining courtyard setting"
                fill
                sizes="(max-width: 768px) 100vw, 620px"
                className="object-cover"
              />
              <span className="absolute bottom-3 left-3 rounded-full border-2 border-[#171717] bg-[#171717]/85 px-3 py-1 font-mono text-[10px] font-black uppercase text-white">
                Casual Dining · Phase 1
              </span>
            </div>

            <div className="relative min-h-[250px] overflow-hidden rounded-[18px] border-[3px] border-[#FFFBF2] retro-shadow md:col-span-3 md:min-h-0">
              <Image
                src={withBasePath("/images/sample/terrace-party.jpg")}
                alt="Illustrative rooftop cafe and terrace seating"
                fill
                sizes="(max-width: 768px) 100vw, 310px"
                className="object-cover"
              />
              <span className="absolute bottom-3 left-3 rounded-full border-2 border-[#171717] bg-[#171717]/85 px-3 py-1 font-mono text-[10px] font-black uppercase text-white">
                Cafes &amp; Rooftops
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 md:col-span-3 md:grid-cols-1 md:grid-rows-2">
              <div className="relative min-h-[145px] overflow-hidden rounded-[18px] border-[3px] border-[#FFFBF2] retro-shadow md:min-h-0">
                <Image
                  src={withBasePath("/images/sample/hero-dining-hall.jpg")}
                  alt="Illustrative indoor AC family dining hall"
                  fill
                  sizes="(max-width: 768px) 50vw, 310px"
                  className="object-cover"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-full border border-white/40 bg-[#171717]/85 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                  Family Halls
                </span>
              </div>
              <div className="relative min-h-[145px] overflow-hidden rounded-[18px] border-[3px] border-[#FFFBF2] retro-shadow md:min-h-0">
                <Image
                  src={withBasePath("/images/sample/evening-entrance.jpg")}
                  alt="Illustrative multi-branch evening storefront"
                  fill
                  sizes="(max-width: 768px) 50vw, 310px"
                  className="object-cover"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-full border border-white/40 bg-[#171717]/85 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                  2–10 Outlet Brands
                </span>
              </div>
            </div>
          </div>

          {/* 5 Full-Width Portrait Surface Reels */}
          <div className="space-y-4">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-heading text-[20px] font-black uppercase tracking-[0.02em] text-white">
                  See every surface at a glance
                </p>
                <p className="text-[12px] text-[#DCFCE7]">
                  Illustrative sample imagery · Honest Phase 1–4 readiness badges
                </p>
              </div>
              <Link
                href="/product"
                className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#FEF08A] hover:underline whitespace-nowrap"
              >
                All 7 surfaces →
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {SURFACE_REELS.map((tile) => (
                <Link
                  key={tile.label}
                  href="/product"
                  className="group relative aspect-[9/14] overflow-hidden rounded-[16px] border-[3px] border-[#FFFBF2] retro-shadow-sm"
                >
                  <Image
                    src={withBasePath(tile.src)}
                    alt={`${tile.label} illustrative preview`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 240px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full border border-[#171717] bg-[#B91C1C] px-2.5 py-0.5 font-mono text-[9px] font-black uppercase tracking-[0.05em] text-white">
                    {tile.tag}
                  </span>
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3 font-heading text-[12px] font-bold text-white">
                    {tile.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Interactive Format Selector Panel on Clean Cream Frame */}
          <div className="rounded-[22px] border-[3px] border-[#171717] bg-[#F7EEDB] p-5 sm:p-7 text-[#171717] retro-shadow-lg">
            <FormatFitSelector />
          </div>
        </div>
      </section>
      <div className="bg-awning-stripe" aria-hidden="true" />

      {/* 7. 6 Bold Color-Blocked Stacked Surface Poster Cards + Readiness Board */}
      <section
        id="sec-workflow"
        aria-labelledby="workflow-heading"
        className="w-full bg-[#F7EEDB] py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-4 md:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#B84214]">
              One Platform · Honest Build Phases
            </p>
            <h2
              id="workflow-heading"
              className="font-heading text-[32px] font-black uppercase leading-[36px] tracking-[-0.02em] text-[#171717] sm:text-[44px]"
            >
              6 surfaces. Zero vaporware.
            </h2>
            <p className="text-[14px] font-bold text-[#B84214]">
              जो आज बन रहा है वही साफ दिखता है — कोई झूठा वादा नहीं
            </p>
          </div>

          <div className="space-y-6">
            {SURFACE_POSTERS.map((poster) => {
              const Icon = poster.icon;
              return (
                <article
                  key={poster.id}
                  className={cn(
                    "grid grid-cols-1 overflow-hidden rounded-[22px] border-[3px] border-[#171717] retro-shadow-lg md:grid-cols-12",
                    poster.bg,
                    poster.text,
                  )}
                >
                  <div className="flex flex-col justify-between gap-5 p-6 sm:p-8 md:col-span-6">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={cn(
                            "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#171717] retro-shadow-sm",
                            poster.iconBg,
                          )}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="inline-flex items-center rounded-full border border-current/40 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.04em]">
                          {poster.badge}
                        </span>
                      </div>
                      <h3 className="font-heading text-[26px] font-black uppercase leading-[29px] sm:text-[32px] sm:leading-[35px]">
                        {poster.title}
                      </h3>
                      <p className={cn("text-[14px] font-bold", poster.sub)}>{poster.hindi}</p>
                      <p className="text-[14px] leading-[21px] opacity-95">{poster.summary}</p>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      <Link
                        href={poster.ctaHref}
                        className={cn(
                          "inline-flex min-h-[42px] items-center rounded-full border-2 border-[#171717] px-5 text-[12px] font-black uppercase tracking-[0.03em] retro-shadow-sm",
                          poster.btnBg,
                        )}
                      >
                        {poster.ctaLabel}
                      </Link>
                      <Link
                        href={poster.moreHref}
                        className="inline-flex min-h-[42px] items-center rounded-full border-2 border-current px-5 text-[12px] font-bold uppercase tracking-[0.03em]"
                      >
                        Learn More →
                      </Link>
                    </div>
                  </div>
                  <div className="relative min-h-[220px] border-t-[3px] border-[#171717] md:col-span-6 md:min-h-[260px] md:border-l-[3px] md:border-t-0">
                    <Image
                      src={withBasePath(poster.img)}
                      alt={poster.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 560px"
                      className="object-cover"
                    />
                  </div>
                </article>
              );
            })}
          </div>

          {/* Complete Honest Readiness Board (sec-readiness) */}
          <div id="sec-readiness" className="scroll-mt-24 space-y-6 pt-8">
            <div className="text-center space-y-2">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#B84214]">
                Full Public Roadmap
              </p>
              <h3 className="font-heading text-[24px] font-black uppercase text-[#171717] sm:text-[30px]">
                Phase 1–4 Readiness Breakdown
              </h3>
            </div>
            <ReadinessBoardSection />
            <p className="rounded-[14px] border-2 border-[#171717] bg-[#FEF3C7] px-5 py-4 text-[13px] leading-[20px] text-[#78350F] retro-shadow-sm">
              <strong className="font-bold">Honest Fit Note: </strong>
              If you run a delivery-only cloud kitchen getting 70%+ orders from Swiggy and Zomato, direct aggregator sync sits on our Phase 4+ roadmap. We&apos;d rather tell you upfront today than waste your week.
            </p>
          </div>
        </div>
      </section>

      {/* 8. Fair Comparison + Indicative Pricing Preview */}
      <section
        id="sec-comparison"
        aria-labelledby="comparison-heading"
        className="w-full border-y-2 border-[#171717] bg-[#EFE4CC] py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1152px] px-4 md:px-6 lg:px-8 space-y-10">
          <div className="mx-auto max-w-[68ch] text-center space-y-2">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#B84214]">
              Fair Category Comparison
            </p>
            <h2
              id="comparison-heading"
              className="font-heading text-[28px] font-black uppercase leading-[32px] tracking-[-0.02em] text-[#171717] sm:text-[38px] sm:leading-[42px]"
            >
              Unified dine-in OS vs. bundles and basic counters.
            </h2>
          </div>

          <div className="overflow-hidden rounded-[18px] border-[3px] border-[#171717] bg-white retro-shadow-lg p-2 sm:p-4">
            <ComparisonTable
              rows={FAIR_COMPARISON_ROWS}
              footnote="Fairness note: Mature incumbents carry multi-year field track records and live Swiggy/Zomato/Tally integrations today. Choose an established aggregator-ready POS if delivery accounts for most of your orders right now."
            />
          </div>
        </div>
      </section>

      <section
        id="sec-pricing-preview"
        aria-labelledby="pricing-heading"
        className="w-full bg-[#F7EEDB] py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8 space-y-10">
          <div className="mx-auto max-w-[68ch] text-center space-y-2">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#B84214]">
              Radical Pricing Clarity
            </p>
            <h2
              id="pricing-heading"
              className="font-heading text-[28px] font-black uppercase leading-[32px] tracking-[-0.02em] text-[#171717] sm:text-[40px] sm:leading-[44px]"
            >
              Simple per-outlet pricing — GST shown honestly.
            </h2>
          </div>

          <PricingPreviewSection />

          {/* Multicolored Painted Brick Mural "BOOK A DEMO" Split Card */}
          <div className="mx-auto max-w-[1040px] grid grid-cols-1 overflow-hidden rounded-[22px] border-[3px] border-[#171717] bg-white retro-shadow-lg md:grid-cols-12">
            <div className="bg-warm-brick relative flex flex-col justify-center gap-2.5 p-8 text-white md:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#2C1810]/65 via-[#2C1810]/45 to-[#2C1810]/65"
              />
              <h2 className="relative font-heading text-[30px] font-black uppercase leading-[32px] retro-display-shadow">
                Book a walkthrough
              </h2>
              <p className="relative text-[14px] font-bold text-[#FEF08A] drop-shadow-[1px_1px_0_#171717]">
                15 मिनट में अपना पूरा फ्लोर देखें
              </p>
              <p className="relative text-[13px] font-semibold leading-[19px] text-[#FFFBF2]">
                Send your printed menu or join a quick founder call — zero hard pitch.
              </p>
            </div>
            <div className="flex flex-col items-center justify-center gap-3 p-8 text-center md:col-span-7">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] border-2 border-[#171717] bg-[#FFF0E6] text-[#EA580C] retro-shadow-sm">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="font-heading text-[19px] font-black uppercase text-[#171717]">
                Apply for the Early-Access Pilot
              </p>
              <p className="max-w-[42ch] text-[13px] text-[#525252]">
                Direct WhatsApp contact &amp; walkthrough scheduling. Transparent pre-launch pricing — zero hidden KDS or QR fees.
              </p>
              <Link
                href="/contact?intent=demo"
                className="marigold-glow mt-1 inline-flex min-h-[46px] items-center gap-2 rounded-full border-2 border-[#171717] bg-[#F5B841] px-7 text-[14px] font-black uppercase text-[#171717]"
              >
                <span>Book 15-Min Demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Deep Espresso Sunburst "ENGINEERING & DPDP TRUST" */}
      <section
        id="sec-trust-architecture"
        aria-labelledby="trust-heading"
        data-theme="kds-dark"
        className="bg-sunburst-dark border-t-2 border-[#171717] py-16 text-[#FFFBF2] lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 md:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#F5B841]">
              Engineering &amp; DPDP Trust
            </p>
            <h2
              id="trust-heading"
              className="font-heading text-[28px] font-black uppercase leading-[32px] sm:text-[40px] sm:leading-[44px]"
            >
              Built for trust through real architecture — not vanity badges.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_PILLARS.map((pillar, idx) => {
              const Icon = TRUST_ICONS[idx] ?? ShieldCheck;
              return (
                <div
                  key={pillar.monoTag}
                  className="rounded-[16px] border border-white/15 bg-white/10 p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#EA580C] text-white">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-[#F5B841]/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#FDE68A]">
                      {pillar.monoTag}
                    </span>
                  </div>
                  <h3 className="font-heading text-[16px] font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-[13px] leading-[20px] text-[#E7E5E4]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col gap-4 rounded-[16px] border border-[#F5B841]/40 bg-black/30 p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-2.5 text-[13px] leading-[20px] text-[#FDE68A]">
              <CreditCard className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Honesty notice: {siteConfig.brandName} describes implemented architectural design choices only. We do not claim third-party ISO, SOC, or PCI-DSS certifications at this pre-launch stage.
              </span>
            </p>
            <Link
              href="/privacy"
              className="inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-full border-2 border-[#171717] bg-[#F5B841] px-5 text-[12px] font-black uppercase text-[#171717] retro-shadow-sm"
            >
              Privacy Approach →
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Straight Answers FAQ Accordion */}
      <section
        id="sec-faq"
        aria-labelledby="faq-heading"
        className="w-full bg-[#F7EEDB] py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[780px] px-4 md:px-6 space-y-8">
          <div className="text-center space-y-2">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#B84214]">
              Straight Answers
            </p>
            <h2
              id="faq-heading"
              className="font-heading text-[28px] font-black uppercase leading-[32px] tracking-[-0.02em] text-[#171717] sm:text-[38px] sm:leading-[42px]"
            >
              Questions from Indian restaurant owners.
            </h2>
          </div>

          <FaqAccordion items={HOMEPAGE_FAQS} defaultValue="live-vs-pilot" />
        </div>
      </section>
    </div>
  );
}
