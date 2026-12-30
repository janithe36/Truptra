import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChefHat,
  CreditCard,
  Flame,
  HeartHandshake,
  Layers,
  Lock,
  ReceiptIndianRupee,
  ShieldCheck,
  Smartphone,
  Wallet,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  FAIR_COMPARISON_ROWS,
  SIMULATOR_MODULE_INDEX,
  TRUST_PILLARS,
} from "@/data/modules";
import { HOMEPAGE_FAQS } from "@/data/faqs";
import {
  Badge,
  Button,
  Card,
  ComparisonTable,
  FaqAccordion,
  SimulationBanner,
} from "@/components/ui";
import { ReadinessBoardSection } from "@/components/sections/ReadinessBoardSection";
import { FormatFitSelector } from "@/components/sections/FormatFitSelector";
import { PricingPreviewSection } from "@/components/sections/PricingPreviewSection";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";

export const metadata: Metadata = {
  title: `${siteConfig.brandName} — Calm Operating System for Indian Dine-In Restaurants`,
  description:
    "Unite live table floor maps, station-wise Kitchen Display, waiter apps, optional zero-login QR ordering, and GST billing on hardware you already own.",
};

const FRICTION_CARDS = [
  {
    icon: Flame,
    title: "Missed KOTs & Wrong Customisations",
    before: "Handwritten slips and verbal notes (\"no onion, less spicy\") get lost across Tandoor and Curry stations.",
    after: "Orders split automatically by kitchen station with bold allergen and customisation callouts.",
  },
  {
    icon: Smartphone,
    title: "Waiters Trapped Running Menus & Bills",
    before: "Guests wave across a full dining room for menus, extra rotis, water, or the check.",
    after: "Guests can optionally scan to browse, add a round, or tap \"Water\"—while captains keep full manual ordering.",
  },
  {
    icon: Calculator,
    title: "Slow Group Checkouts",
    before: "Group tables wait 10 minutes while staff manually split UPI and cash on a calculator.",
    after: "Multi-round orders merge into one exact CGST/SGST bill with clean equal or mixed-tender splits.",
  },
  {
    icon: Wallet,
    title: "Bundle Traps & Vanishing Support",
    before: "Entry apps omit KDS, legacy stacks lock KDS and QR behind extra bundles, and support slows after payment.",
    after: "One unified dine-in subscription, clear GST totals upfront, and direct founder-led pilot onboarding.",
  },
] as const;

const WORKFLOW_STEPS = [
  {
    num: "01",
    role: "FOR GUESTS",
    icon: Smartphone,
    title: "Optional zero-login QR menu & multi-round ordering",
    points: [
      "Browse FSSAI Veg, Non-Veg, Egg & Jain tags on any phone browser",
      "No forced mobile number login just to view your menu",
      "Track dish status, call water, or request the check calmly",
    ],
  },
  {
    num: "02",
    role: "FOR WAITERS & KITCHEN",
    icon: ChefHat,
    title: "Approval gate, station KDS & manual captain entry",
    points: [
      "Optional staff approval gate stops spoofed table orders",
      "Tickets split automatically to Tandoor, Curry & Drinks stations",
      "3-tap Waiter App feeds printed-menu orders into the same queue",
    ],
  },
  {
    num: "03",
    role: "FOR OWNERS & CASHIERS",
    icon: ReceiptIndianRupee,
    title: "Merged multi-round GST bill & live owner pulse",
    points: [
      "Exact integer-paise 5% standalone or 18% hotel CGST/SGST",
      "Equal or mixed UPI + Cash splits; service charge OFF by default",
      "Today's live table count, orders, and sales update immediately",
    ],
  },
] as const;

const TRUST_ICONS = [Layers, Lock, Calculator, ShieldCheck] as const;

export default function HomePage() {
  return (
    <div className="w-full">
      {/* Section 2: Above-the-Fold Split Hero (sec-hero) */}
      <section
        id="sec-hero"
        aria-labelledby="hero-heading"
        className="mx-auto w-full max-w-[1280px] px-4 py-12 md:px-6 lg:px-8 lg:py-20"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-6">
            <Badge variant="available" className="py-1.5">
              Building with Founding Indian Restaurants · Early-Access Pilot Open
            </Badge>

            <h1
              id="hero-heading"
              className="font-heading text-[32px] font-bold leading-[38px] tracking-[-0.025em] text-[#171717] sm:text-[42px] sm:leading-[48px] lg:text-[52px] lg:leading-[58px]"
            >
              One calm operating system for busy dine-in floors, kitchens, and counters.
            </h1>

            <p className="max-w-[60ch] text-[16px] leading-[25px] text-[#525252] lg:text-[18px] lg:leading-[28px]">
              {siteConfig.brandName} brings your live table floor map, station-wise Kitchen Display, waiter app, optional zero-signup QR ordering, and GST billing into one clean platform—running on the phones, tablets, and thermal printers you already own.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild variant="primary" size="lg" className="w-full sm:w-auto">
                <a href="#sec-simulator">
                  <span>Explore Interactive Demo</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                <Link href="/contact?intent=demo">Book a 15-Min Walkthrough</Link>
              </Button>
            </div>

            <ul className="grid grid-cols-1 gap-2 pt-2 text-[13px] font-medium text-[#525252] sm:grid-cols-3">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                <span>0% commission on table orders</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                <span>No forced guest phone numbers</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                <span>No KDS or QR bundle traps</span>
              </li>
            </ul>
          </div>

          {/* Phase 3 Reserved Slot: HeroLiveTableSyncWidget (zero dead buttons, zero CLS) */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[16px] border border-[#E5E2DC] bg-white shadow-sm min-h-[400px] flex flex-col">
              <SimulationBanner
                readinessLabel="Phase 3 Live Sync Slot"
                readinessVariant="mvp-dev"
              />
              <div className="flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 border-b border-[#E5E2DC] pb-4">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#6B6B6B]">
                      Table 05 · Sample Flow Preview
                    </p>
                    <h2 className="mt-1 font-heading text-[20px] font-bold text-[#171717]">
                      One Order, Three Connected Screens
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B91C1C]/25 bg-[#FEE2E2] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#7F1D1D] shrink-0">
                    <span className="animate-live-pulse h-2 w-2 rounded-full bg-[#B91C1C]" aria-hidden="true" />
                    T5 · SAMPLE
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3 rounded-[10px] border border-[#E5E2DC] bg-[#FAF9F7] p-3.5">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#171717] font-mono text-[12px] font-bold text-white">
                      1
                    </span>
                    <div>
                      <p className="text-[14px] font-semibold text-[#171717]">
                        Table 05 Orders (QR or Captain)
                      </p>
                      <p className="text-[13px] text-[#525252] tabular-nums">
                        Paneer Makhani, Dal Makhani, 4× Garlic Naan, 2× Mango Lassi, Gulab Jamun · ₹1,200.00
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-[10px] border border-[#2A2D35] bg-[#16181D] p-3.5 text-[#F5F5F7]">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E8632B] font-mono text-[12px] font-bold text-[#0C0D10]">
                      2
                    </span>
                    <div>
                      <p className="text-[14px] font-semibold">
                        Kitchen Stations Fire Automatically
                      </p>
                      <p className="font-mono text-[12px] text-[#A1A6B3]">
                        TANDOOR · CURRY (NO ONION) · DRINKS — 52px SLA controls
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-[10px] border border-[#15803D]/30 bg-[#DCFCE7]/55 p-3.5">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#15803D] font-mono text-[12px] font-bold text-white">
                      3
                    </span>
                    <div>
                      <p className="text-[14px] font-semibold text-[#14532D]">
                        Split UPI + 5% GST Bill Ready
                      </p>
                      <p className="text-[13px] text-[#14532D] tabular-nums">
                        CGST ₹30.00 + SGST ₹30.00 = ₹1,260.00 (₹630.00 × 2 equal split)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <p className="text-[12px] text-[#6B6B6B]">
                    Interactive click-through mounts here in Phase 3.
                  </p>
                  <Button asChild variant="secondary" size="sm">
                    <Link href="/demo">
                      <span>View Sandbox Preview</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: The Real Dine-In Friction Strip (sec-problems) */}
      <section
        id="sec-problems"
        aria-labelledby="problems-heading"
        className="mx-auto w-full max-w-[1280px] px-4 py-14 md:px-6 lg:px-8 lg:py-16"
      >
        <div className="mx-auto max-w-[68ch] text-center space-y-2.5">
          <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#C94A16]">
            The Real Dine-In Friction
          </p>
          <h2
            id="problems-heading"
            className="font-heading text-[26px] font-bold leading-[32px] tracking-[-0.02em] text-[#171717] lg:text-[36px] lg:leading-[44px]"
          >
            Saturday 8:30 PM shouldn&apos;t feel like firefighting.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FRICTION_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Card
                key={card.title}
                className="flex h-full flex-col gap-4 hover:border-[#C94A16]/45"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#E5E2DC] bg-[#FFF3ED] text-[#C94A16]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-[18px] font-semibold leading-[24px] tracking-[-0.01em] text-[#171717]">
                  {card.title}
                </h3>
                <div className="space-y-3 text-[14px] leading-[21px]">
                  <p className="text-[#6B6B6B]">
                    <span className="font-semibold text-[#525252]">Before: </span>
                    {card.before}
                  </p>
                  <p className="border-t border-[#E5E2DC] pt-3 text-[#171717]">
                    <span className="font-semibold text-[#A93B0E]">With {siteConfig.brandName}: </span>
                    {card.after}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        <p className="mt-8 text-center">
          <a
            href="#sec-simulator"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#C94A16] underline-offset-4 hover:underline"
          >
            <span>See how all 8 screens stay in sync</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </p>
      </section>

      {/* Section 4: Flagship 8-Module Interactive Simulator Mount Slot (sec-simulator) */}
      <section
        id="sec-simulator"
        aria-labelledby="simulator-heading"
        className="w-full border-y border-[#E5E2DC] bg-[#F3F1ED] py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8 space-y-8">
          <div className="mx-auto max-w-[70ch] text-center space-y-3">
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#C94A16]">
              Cross-Synchronized Sandbox
            </p>
            <h2
              id="simulator-heading"
              className="font-heading text-[26px] font-bold leading-[32px] tracking-[-0.02em] text-[#171717] lg:text-[36px] lg:leading-[44px]"
            >
              Click through the actual workflow before you talk to us.
            </h2>
            <p className="text-[15px] leading-[24px] text-[#525252] lg:text-[16px]">
              Switch between all 8 operational screens below. Place an order on Table 05, cook it on the Kitchen Display, and settle the GST bill on the counter POS—all using live simulated sample data.
            </p>
          </div>

          <div className="overflow-hidden rounded-[16px] border border-[#E5E2DC] bg-white min-h-[440px] flex flex-col">
            <SimulationBanner
              readinessLabel="Core Dine-In MVP · Pilot Development"
              readinessVariant="mvp-dev"
            />

            <div className="grid flex-1 grid-cols-1 gap-6 p-5 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-heading text-[18px] font-bold text-[#171717]">
                    Interactive 8-Module Sandbox — Wiring in Phase 3
                  </p>
                  <Badge variant="simulation">Reserved Mount Slot</Badge>
                </div>
                <p className="text-[14px] leading-[21px] text-[#525252]">
                  The full client-side Zustand sandbox mounts directly into this reserved slot in Phase 3 with zero layout shift. Every module carries its honest Phase 1–4 readiness badge:
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {SIMULATOR_MODULE_INDEX.map((mod) => (
                    <div
                      key={mod.num}
                      className="rounded-[10px] border border-[#E5E2DC] bg-[#FAF9F7] p-3.5 space-y-1.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-heading text-[14px] font-bold text-[#171717]">
                          <span className="mr-1.5 font-mono text-[12px] text-[#C94A16]">
                            0{mod.num}
                          </span>
                          {mod.title}
                        </p>
                      </div>
                      <Badge variant={mod.variant} className="text-[11px] py-0.5">
                        {mod.status}
                      </Badge>
                      <p className="text-[12px] leading-[18px] text-[#525252]">
                        {mod.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="flex flex-col justify-between gap-5 rounded-[12px] border border-[#E5E2DC] bg-[#FAF9F7] p-5 lg:col-span-4">
                <div className="space-y-3">
                  <Badge variant="available">Zero Signup Gate</Badge>
                  <h3 className="font-heading text-[18px] font-bold text-[#171717]">
                    What You&apos;ll Test Live in Phase 3
                  </h3>
                  <ul className="space-y-2 text-[13px] leading-[19px] text-[#525252]">
                    <li>• QR order fires straight into Dark-Mode KDS &amp; Floor Map</li>
                    <li>• KDS 86 Sold Out disables dishes live inside QR Menu</li>
                    <li>• POS 5%/18% GST split settlement updates Analytics live</li>
                    <li>• One-click Reset Demo restores the deterministic seed</li>
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <Button asChild variant="primary" size="md" className="w-full">
                    <Link href="/demo">Open Fullscreen Sandbox Preview</Link>
                  </Button>
                  <Button asChild variant="outline" size="md" className="w-full">
                    <Link href="/product">Explore All 7 Surfaces</Link>
                  </Button>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: 3-Persona Workflow + Human-First Guarantee (sec-workflow) */}
      <section
        id="sec-workflow"
        aria-labelledby="workflow-heading"
        className="mx-auto w-full max-w-[1280px] px-4 py-16 md:px-6 lg:px-8 lg:py-20 space-y-10"
      >
        <div className="mx-auto max-w-[68ch] text-center space-y-2.5">
          <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#C94A16]">
            One Table, Three Teams
          </p>
          <h2
            id="workflow-heading"
            className="font-heading text-[26px] font-bold leading-[32px] tracking-[-0.02em] text-[#171717] lg:text-[36px] lg:leading-[44px]"
          >
            One table. Three teams. Nobody shouting across the floor.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {WORKFLOW_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="flex flex-col rounded-[12px] border border-[#E5E2DC] bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[32px] font-semibold leading-none text-[#C94A16] tabular-nums">
                    {step.num}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E2DC] bg-[#F3F1ED] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#525252]">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {step.role}
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-[19px] font-bold leading-[26px] text-[#171717]">
                  {step.title}
                </h3>
                <ul className="mt-4 space-y-2 text-[14px] leading-[20px] text-[#525252]">
                  {step.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-4 rounded-[16px] border border-[#C94A16]/35 bg-[#FFF3ED] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="flex items-start gap-3.5 max-w-[74ch]">
            <HeartHandshake className="mt-0.5 h-6 w-6 shrink-0 text-[#C94A16]" aria-hidden="true" />
            <div className="space-y-1">
              <p className="font-heading text-[16px] font-bold text-[#171717]">
                Human-First Guarantee: QR ordering is always optional—never forced.
              </p>
              <p className="text-[14px] leading-[22px] text-[#525252]">
                Older guests, families, or anyone who prefers a printed menu simply orders with your captain. Waiters punch manual orders into the exact same kitchen and billing queue, and guests are never forced to share their mobile number just to view your menu.
              </p>
            </div>
          </div>
          <Button asChild variant="outline" size="md" className="shrink-0">
            <Link href="/product">Explore All 7 Surfaces</Link>
          </Button>
        </div>
      </section>

      {/* Section 6: Honest Readiness & Public Roadmap Board (sec-readiness) */}
      <section
        id="sec-readiness"
        aria-labelledby="readiness-heading"
        className="w-full border-y border-[#E5E2DC] bg-[#FAF9F7] py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8 space-y-10">
          <div className="mx-auto max-w-[70ch] text-center space-y-2.5">
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#C94A16]">
              Honest Build Status
            </p>
            <h2
              id="readiness-heading"
              className="font-heading text-[26px] font-bold leading-[32px] tracking-[-0.02em] text-[#171717] lg:text-[36px] lg:leading-[44px]"
            >
              No vaporware. Here is exactly what we&apos;re building first—and what comes next.
            </h2>
          </div>

          <ReadinessBoardSection />

          <div className="flex flex-col gap-4 rounded-[12px] border border-[#B45309]/30 bg-[#FEF3C7]/65 p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[76ch] text-[14px] leading-[21px] text-[#78350F]">
              <strong className="font-semibold">Honest Fit Note: </strong>
              Full transparency: If you run a delivery-only cloud kitchen getting 70%+ of orders from Swiggy and Zomato, direct aggregator sync sits on our Phase 4+ roadmap. We&apos;d rather tell you upfront today than waste your week.
            </p>
            <Button asChild variant="secondary" size="md" className="shrink-0">
              <Link href="/contact?intent=pilot">Apply to Shape the Pilot</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Section 7: Built for Your Format Selector (sec-formats) */}
      <section
        id="sec-formats"
        aria-labelledby="formats-heading"
        className="mx-auto w-full max-w-[1280px] px-4 py-16 md:px-6 lg:px-8 lg:py-20 space-y-8"
      >
        <div className="mx-auto max-w-[68ch] text-center space-y-2.5">
          <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#C94A16]">
            Format Fit Selector
          </p>
          <h2
            id="formats-heading"
            className="font-heading text-[26px] font-bold leading-[32px] tracking-[-0.02em] text-[#171717] lg:text-[36px] lg:leading-[44px]"
          >
            Built for lively Indian dine-in rooms—and upfront about where it fits best.
          </h2>
        </div>

        <FormatFitSelector />
      </section>

      {/* Section 8: Honest Structural Comparison Table (sec-comparison) */}
      <section
        id="sec-comparison"
        aria-labelledby="comparison-heading"
        className="w-full border-y border-[#E5E2DC] bg-[#F3F1ED] py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1152px] px-4 md:px-6 lg:px-8 space-y-8">
          <div className="mx-auto max-w-[68ch] text-center space-y-2.5">
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#C94A16]">
              Fair Category Comparison
            </p>
            <h2
              id="comparison-heading"
              className="font-heading text-[26px] font-bold leading-[32px] tracking-[-0.02em] text-[#171717] lg:text-[36px] lg:leading-[44px]"
            >
              Where a unified dine-in OS differs from bundles and basic counters.
            </h2>
          </div>

          <ComparisonTable
            rows={FAIR_COMPARISON_ROWS}
            footnote="Fairness note: Mature incumbents carry multi-year field track records and live Swiggy/Zomato/Tally integrations today. Choose an established aggregator-ready POS if delivery accounts for most of your orders right now."
          />

          <div className="text-center">
            <Button asChild variant="outline" size="md">
              <Link href="/pricing">
                <span>Explore Indicative Pricing</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Section 9: Transparent Indicative Pricing Preview (sec-pricing-preview) */}
      <section
        id="sec-pricing-preview"
        aria-labelledby="pricing-heading"
        className="mx-auto w-full max-w-[1280px] px-4 py-16 md:px-6 lg:px-8 lg:py-20 space-y-8"
      >
        <div className="mx-auto max-w-[68ch] text-center space-y-2.5">
          <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#C94A16]">
            Radical Pricing Clarity
          </p>
          <h2
            id="pricing-heading"
            className="font-heading text-[26px] font-bold leading-[32px] tracking-[-0.02em] text-[#171717] lg:text-[36px] lg:leading-[44px]"
          >
            Simple per-outlet pricing—with GST shown honestly.
          </h2>
        </div>

        <PricingPreviewSection />
      </section>

      {/* Section 10: Dark Engineering & DPDP Trust Strip (sec-trust-architecture) */}
      <section
        id="sec-trust-architecture"
        aria-labelledby="trust-heading"
        data-theme="kds-dark"
        className="w-full bg-[#111318] text-[#F5F5F7] py-16 lg:py-20 border-y border-[#2A2D35]"
      >
        <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[64ch] space-y-2.5">
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#E8632B]">
                Engineering &amp; DPDP Trust
              </p>
              <h2
                id="trust-heading"
                className="font-heading text-[26px] font-bold leading-[32px] tracking-[-0.02em] lg:text-[36px] lg:leading-[44px]"
              >
                Built for trust through verifiable architecture—not vanity badges.
              </h2>
            </div>
            <Button asChild variant="dark-outline" size="md" className="shrink-0">
              <Link href="/privacy">Read Our Privacy &amp; Data Approach</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_PILLARS.map((pillar, idx) => {
              const Icon = TRUST_ICONS[idx] ?? ShieldCheck;
              return (
                <div
                  key={pillar.monoTag}
                  className="rounded-[12px] border border-[#2A2D35] bg-[#16181D] p-5 space-y-3 transition-colors hover:border-[#3D4250]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#2A2D35] bg-[#1F222A] text-[#E8632B]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-[#60A5FA]/30 bg-[#142038] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#93C5FD]">
                      {pillar.monoTag}
                    </span>
                  </div>
                  <h3 className="font-heading text-[17px] font-semibold leading-[24px] text-[#F5F5F7]">
                    {pillar.title}
                  </h3>
                  <p className="text-[14px] leading-[21px] text-[#A1A6B3]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          <p className="flex items-start gap-2.5 text-[13px] leading-[20px] text-[#A1A6B3]">
            <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-[#93C5FD]" aria-hidden="true" />
            <span>
              Honesty notice: {siteConfig.brandName} describes implemented architectural design choices only. We do not claim third-party ISO, SOC, or PCI-DSS certifications at this pre-launch stage.
            </span>
          </p>
        </div>
      </section>

      {/* Section 11: Operator FAQ Accordion + Final CTA Banner (SiteFooter is in layout.tsx) */}
      <section
        id="sec-faq"
        aria-labelledby="faq-heading"
        className="mx-auto w-full max-w-[768px] px-4 pt-16 pb-4 md:px-6 lg:pt-20 space-y-8"
      >
        <div className="text-center space-y-2.5">
          <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#C94A16]">
            Straight Answers
          </p>
          <h2
            id="faq-heading"
            className="font-heading text-[26px] font-bold leading-[32px] tracking-[-0.02em] text-[#171717] lg:text-[36px] lg:leading-[44px]"
          >
            Real-world questions from Indian restaurant owners.
          </h2>
        </div>

        <FaqAccordion items={HOMEPAGE_FAQS} defaultValue="live-vs-pilot" />
      </section>

      <FinalCtaBanner />
    </div>
  );
}
