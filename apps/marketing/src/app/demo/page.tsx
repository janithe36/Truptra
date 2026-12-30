import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SIMULATOR_MODULE_INDEX } from "@/data/modules";
import { Badge, Button, SimulationBanner } from "@/components/ui";

export const metadata: Metadata = {
  title: `Interactive Demo Sandbox | ${siteConfig.brandName}`,
  description:
    "Explore Truptra's 8-module restaurant workflow in your browser—zero signup gate, clearly labeled sample restaurant data.",
};

export default function DemoPage() {
  return (
    <div className="w-full">
      <div className="w-full border-b border-[#E5E2DC] bg-white">
        <SimulationBanner
          readinessLabel="Zero Signup Gate · Phase 3 Mount Shell"
          readinessVariant="mvp-dev"
          className="justify-center sm:justify-between px-4 lg:px-8"
        />
      </div>

      <section className="mx-auto w-full max-w-[1280px] px-4 py-12 md:px-6 lg:px-8 lg:py-16 space-y-8">
        <div className="max-w-[72ch] space-y-3">
          <Badge variant="simulation">Zaika Spice Kitchen — Sample Outlet</Badge>
          <h1 className="font-heading text-[30px] font-bold leading-[36px] tracking-[-0.025em] text-[#171717] sm:text-[40px] sm:leading-[46px]">
            Try the full dine-in loop in your browser
          </h1>
          <p className="text-[16px] leading-[25px] text-[#525252]">
            No signup form, no sales gate—sample restaurant data only. This fullscreen shell reserves the exact container where all 8 cross-synchronized interactive modules (Zustand store + deterministic seed) wire live in Phase 3.
          </p>
        </div>

        {/* Guided Table 05 Story Strip */}
        <div className="grid grid-cols-1 gap-4 rounded-[12px] border border-[#E5E2DC] bg-[#F3F1ED] p-5 md:grid-cols-3">
          <div className="space-y-1">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#C94A16]">
              Step 01 · QR / Waiter
            </p>
            <p className="text-[14px] font-semibold text-[#171717]">
              Submit an order for Table 05
            </p>
            <p className="text-[13px] text-[#525252]">
              Zero-login guest menu or 3-tap manual waiter entry.
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#C94A16]">
              Step 02 · Station KDS
            </p>
            <p className="text-[14px] font-semibold text-[#171717]">
              Cook, mark Ready &amp; test 86 Sold Out
            </p>
            <p className="text-[13px] text-[#525252]">
              Tandoor, Curry &amp; Drinks tickets update QR tracker and Waiter alerts live.
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#C94A16]">
              Step 03 · Counter POS &amp; Analytics
            </p>
            <p className="text-[14px] font-semibold text-[#171717]">
              Split 5%/18% GST bill &amp; settle
            </p>
            <p className="text-[13px] text-[#525252]">
              Exact integer-paise invoice increments Today&apos;s Analytics live.
            </p>
          </div>
        </div>

        {/* Fullscreen Sandbox Mount Container */}
        <div
          id="sandbox-mount-slot"
          className="overflow-hidden rounded-[16px] border border-[#E5E2DC] bg-white min-h-[480px]"
        >
          <SimulationBanner
            readinessLabel="Interactive 8-Module Sandbox — Wiring in Phase 3"
            readinessVariant="mvp-dev"
          />
          <div className="p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SIMULATOR_MODULE_INDEX.map((mod) => (
                <div
                  key={mod.num}
                  className="flex flex-col justify-between gap-3 rounded-[12px] border border-[#E5E2DC] bg-[#FAF9F7] p-4"
                >
                  <div className="space-y-2">
                    <p className="font-mono text-[12px] font-semibold text-[#C94A16]">
                      MODULE 0{mod.num}
                    </p>
                    <h2 className="font-heading text-[16px] font-bold text-[#171717]">
                      {mod.title}
                    </h2>
                    <Badge variant={mod.variant} className="text-[11px] py-0.5">
                      {mod.status}
                    </Badge>
                    <p className="text-[13px] leading-[19px] text-[#525252]">
                      {mod.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 rounded-[12px] border border-[#E5E2DC] bg-[#F3F1ED] p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[14px] text-[#525252]">
                Want a guided walkthrough on your real menu instead of waiting for Phase 3 browser wiring?
              </p>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <Button asChild variant="outline" size="md">
                  <Link href="/product">Review 7 Surfaces</Link>
                </Button>
                <Button asChild variant="primary" size="md">
                  <Link href="/contact?intent=demo">
                    <span>Book 15-Min Walkthrough</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
