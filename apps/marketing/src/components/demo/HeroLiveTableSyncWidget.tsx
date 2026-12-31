"use client";

import * as React from "react";
import Link from "next/link";
import * as m from "motion/react-m";
import { ArrowRight, CheckCircle2, ChefHat, ReceiptIndianRupee, Smartphone } from "lucide-react";
import { formatInr } from "@/lib/money";
import { SimulationBanner } from "@/components/ui/DeviceFrame";
import { MotionIsland } from "@/components/motion/MotionIsland";
import { cn } from "@/lib/utils";

type SyncStep = 1 | 2 | 3;

const STEPS: readonly {
  id: SyncStep;
  label: string;
  short: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
}[] = [
  { id: 1, label: "1. Table 05 Orders", short: "1. Order", icon: Smartphone },
  { id: 2, label: "2. Kitchen Stations Fire", short: "2. Kitchen", icon: ChefHat },
  { id: 3, label: "3. Split UPI + GST Bill", short: "3. Bill", icon: ReceiptIndianRupee },
];

/**
 * Hero right-column interactive widget (opacity: 1 on initial server paint, fixed min-height
 * so LCP and CLS = 0.00 budgets are never penalized).
 */
export function HeroLiveTableSyncWidget() {
  const [step, setStep] = React.useState<SyncStep>(1);
  const [hasSwitched, setHasSwitched] = React.useState(false);

  const selectStep = (next: SyncStep) => {
    setHasSwitched(true);
    setStep(next);
  };

  return (
    <MotionIsland mode="animation">
    <div className="relative flex min-h-[430px] flex-col overflow-hidden rounded-[20px] border-[3px] border-[#171717] bg-[#FFFBF2] retro-shadow-lg text-[#171717]">
      <SimulationBanner
        outletLabel="Zaika Spice Kitchen"
        readinessLabel="Table 05 Live Sync"
        readinessVariant="mvp-dev"
      />

      <div className="flex flex-1 flex-col justify-between gap-4 p-4 sm:p-6">
        {/* 3-step switcher */}
        <div
          role="tablist"
          aria-label="Preview Table 05 workflow step"
          className="grid grid-cols-3 gap-1.5 rounded-[10px] border border-[#E5E2DC] bg-[#F3F1ED] p-1"
        >
          {STEPS.map((s) => {
            const active = s.id === step;
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectStep(s.id)}
                className={cn(
                  "flex min-h-[44px] items-center justify-center gap-1.5 rounded-[8px] px-2 text-[12px] font-semibold transition-colors duration-150 cursor-pointer",
                  active
                    ? "bg-[#171717] text-white"
                    : "text-[#525252] hover:bg-white/75 hover:text-[#171717]",
                )}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden={true} />
                <span className="hidden sm:inline">{s.label}</span>
                <span className="sm:hidden">{s.short}</span>
              </button>
            );
          })}
        </div>

        {/* Step panel — opacity: 1 on SSR first paint (LCP safe); 180ms crossfade on switches */}
        <m.div
          key={step}
          role="tabpanel"
          initial={hasSwitched ? { opacity: 0.25, y: 4 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="min-h-[224px] rounded-[12px] border border-[#E5E2DC] bg-[#FAF9F7] p-4"
        >
          {step === 1 ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#525252]">
                  TABLE 05 · NO LOGIN NEEDED
                </span>
                <span className="rounded-full border border-[#15803D]/30 bg-[#DCFCE7] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#14532D]">
                  QR OR WAITER
                </span>
              </div>
              <ul className="space-y-2 text-[13px] tabular-nums">
                <li className="flex justify-between gap-2 border-b border-[#E5E2DC] pb-1.5">
                  <span className="font-medium text-[#171717]">
                    1× Paneer Makhani <span className="text-[11px] font-semibold text-[#B45309]">(No Onion)</span>
                  </span>
                  <span className="font-mono text-[#171717]">{formatInr(32_000)}</span>
                </li>
                <li className="flex justify-between gap-2 border-b border-[#E5E2DC] pb-1.5">
                  <span className="font-medium text-[#171717]">1× Dal Makhani</span>
                  <span className="font-mono text-[#171717]">{formatInr(28_000)}</span>
                </li>
                <li className="flex justify-between gap-2 border-b border-[#E5E2DC] pb-1.5">
                  <span className="font-medium text-[#171717]">4× Garlic Naan · 2× Mango Lassi</span>
                  <span className="font-mono text-[#171717]">{formatInr(52_000)}</span>
                </li>
                <li className="flex justify-between gap-2">
                  <span className="font-medium text-[#171717]">1× Gulab Jamun</span>
                  <span className="font-mono text-[#171717]">{formatInr(8_000)}</span>
                </li>
              </ul>
              <p className="font-mono text-[12px] font-semibold text-[#A93B0E] tabular-nums">
                Subtotal: {formatInr(120_000)} → Tap step 2 to fire stations
              </p>
            </div>
          ) : step === 2 ? (
            <div className="space-y-3 rounded-[10px] bg-[#0C0D10] p-3.5 text-[#F5F5F7]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  DARK-MODE KDS · ORD-214
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#86EFAC]">
                  <span className="animate-live-pulse h-2 w-2 rounded-full bg-[#22C55E]" aria-hidden="true" />
                  3 STATIONS
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 text-[12px]">
                <div className="rounded-[8px] border border-[#2A2D35] bg-[#16181D] p-2.5 space-y-1">
                  <p className="font-mono text-[10px] font-semibold text-[#FCD34D]">TANDOOR</p>
                  <p className="font-bold">4× Garlic Naan</p>
                  <p className="font-mono text-[11px] text-[#86EFAC] tabular-nums">00:45 · ON TIME</p>
                </div>
                <div className="rounded-[8px] border border-[#2A2D35] bg-[#16181D] p-2.5 space-y-1">
                  <p className="font-mono text-[10px] font-semibold text-[#93C5FD]">CURRY</p>
                  <p className="font-bold">1× Paneer Makhani</p>
                  <p className="inline-block rounded bg-[#FEF3C7] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#78350F]">
                    NO ONION
                  </p>
                </div>
                <div className="rounded-[8px] border border-[#2A2D35] bg-[#16181D] p-2.5 space-y-1">
                  <p className="font-mono text-[10px] font-semibold text-[#86EFAC]">DRINKS</p>
                  <p className="font-bold">2× Mango Lassi</p>
                  <p className="font-mono text-[11px] text-[#86EFAC] tabular-nums">00:30 · ON TIME</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#525252]">
                  INV-2627-000214 · STANDALONE 5% GST
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#14532D]">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  INTEGER PAISE
                </span>
              </div>
              <dl className="space-y-1.5 text-[13px] tabular-nums">
                <div className="flex justify-between text-[#525252]">
                  <dt>Subtotal (Service charge OFF)</dt>
                  <dd className="font-mono text-[#171717]">{formatInr(120_000)}</dd>
                </div>
                <div className="flex justify-between text-[#525252]">
                  <dt>CGST 2.5% + SGST 2.5%</dt>
                  <dd className="font-mono text-[#171717]">{formatInr(3_000)} + {formatInr(3_000)}</dd>
                </div>
                <div className="flex justify-between border-t border-[#E5E2DC] pt-2 text-[15px] font-bold text-[#171717]">
                  <dt>Grand Total</dt>
                  <dd className="font-mono text-[#A93B0E]">{formatInr(126_000)}</dd>
                </div>
              </dl>
              <div className="grid grid-cols-2 gap-2 text-[12px] font-semibold tabular-nums">
                <div className="rounded-[8px] border border-[#15803D]/25 bg-[#DCFCE7]/60 p-2 text-[#14532D]">
                  Share 1 (UPI): {formatInr(63_000)}
                </div>
                <div className="rounded-[8px] border border-[#E5E2DC] bg-white p-2 text-[#171717]">
                  Share 2 (Cash): {formatInr(63_000)}
                </div>
              </div>
            </div>
          )}
        </m.div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <a
            href="#sec-simulator"
            className="text-[13px] font-semibold text-[#A93B0E] underline-offset-4 hover:underline"
          >
            Jump to full 8-module sandbox ↓
          </a>
          <Link
            href="/demo"
            className="inline-flex min-h-[36px] items-center gap-1 rounded-[8px] bg-[#171717] px-3 text-[12px] font-semibold text-white hover:bg-[#2C2C2C]"
          >
            <span>Fullscreen</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
    </MotionIsland>
  );
}
