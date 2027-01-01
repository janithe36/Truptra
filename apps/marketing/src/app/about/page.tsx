import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, Layers, Lock, MapPin, ShieldCheck, User } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CAPABILITY_MATRIX, TRUST_PILLARS } from "@/data/modules";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ReadinessBoardSection } from "@/components/sections/ReadinessBoardSection";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "About Truptra & Complete 24-Item Public Roadmap (IN)",
  description:
    "Why we are building Truptra for lively Indian dine-in rooms, our 4 engineering pillars, and exact Phase 1–4 readiness across all 24 capabilities.",
  alternates: { canonical: "/about" },
};

const PILLAR_ICONS = [Layers, Lock, Calculator, ShieldCheck] as const;

export default function AboutPage() {
  return (
    <div className="w-full">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About & Roadmap", path: "/about" },
        ])}
      />
      <section className="mx-auto w-full max-w-[1280px] px-4 py-12 md:px-6 lg:px-8 lg:py-16 space-y-6">
        <Badge variant="available">Phase 0 Blueprint Complete · Early Access</Badge>
        <h1 className="max-w-[26ch] font-heading text-[30px] font-bold leading-[36px] tracking-[-0.025em] text-[#171717] sm:text-[42px] sm:leading-[48px]">
          Built from the ground up for how Indian restaurants actually run on a Friday night.
        </h1>
        <p className="max-w-[68ch] text-[16px] leading-[25px] text-[#525252]">
          {siteConfig.brandName} ({siteConfig.pronunciation}, rooted in <em>Trupti</em> — deep dining satisfaction — and <em>-tra</em> — structured system) exists to close the gap between bare counter-billing apps and expensive, locked-in legacy POS bundles. We publish our real engineering stage openly instead of hiding behind sales demos.
        </p>

        <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2 max-w-[720px]">
          <Card className="flex items-start gap-3">
            <User className="mt-0.5 h-5 w-5 shrink-0 text-[#A93B0E]" aria-hidden="true" />
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#6B6B6B]">
                Founder / Builder Contact
              </p>
              <p className="mt-1 text-[15px] font-semibold text-[#171717]">
                {siteConfig.placeholders.founderName}
              </p>
              <p className="text-[13px] text-[#525252]">
                Entity: {siteConfig.placeholders.legalEntityName}
              </p>
            </div>
          </Card>

          <Card className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#A93B0E]" aria-hidden="true" />
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#6B6B6B]">
                Pilot Launch Geography
              </p>
              <p className="mt-1 text-[15px] font-semibold text-[#171717]">
                {siteConfig.placeholders.pilotCity}
              </p>
              <p className="text-[13px] text-[#525252]">
                Cohort limit: {siteConfig.placeholders.pilotCohortLimit} dine-in outlets
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* 4 Architectural Pillars */}
      <section
        aria-labelledby="pillars-heading"
        data-theme="kds-dark"
        className="w-full border-y border-[#2A2D35] bg-[#111318] py-16 text-[#F5F5F7]"
      >
        <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8 space-y-8">
          <div className="max-w-[66ch] space-y-2">
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#E8632B]">
              Architectural Pillars
            </p>
            <h2
              id="pillars-heading"
              className="font-heading text-[26px] font-bold leading-[32px] tracking-[-0.02em] lg:text-[34px]"
            >
              Calm software starts with disciplined engineering defaults.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] ?? ShieldCheck;
              return (
                <div
                  key={pillar.monoTag}
                  className="rounded-[12px] border border-[#2A2D35] bg-[#16181D] p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#2A2D35] bg-[#1F222A] text-[#E8632B]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-[#60A5FA]/30 bg-[#142038] px-2.5 py-0.5 font-mono text-[11px] text-[#93C5FD]">
                      {pillar.monoTag}
                    </span>
                  </div>
                  <h3 className="font-heading text-[17px] font-semibold text-[#F5F5F7]">
                    {pillar.title}
                  </h3>
                  <p className="text-[14px] leading-[21px] text-[#A1A6B3]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Public 4-Phase Roadmap */}
      <section
        id="roadmap"
        aria-labelledby="roadmap-heading"
        className="scroll-mt-24 mx-auto w-full max-w-[1280px] px-4 py-16 md:px-6 lg:px-8 space-y-10"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[68ch] space-y-2">
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#A93B0E]">
              Public Roadmap · Zero Vaporware
            </p>
            <h2
              id="roadmap-heading"
              className="font-heading text-[26px] font-bold leading-[32px] tracking-[-0.02em] text-[#171717] lg:text-[34px]"
            >
              Exact status of all 24 planned capabilities.
            </h2>
          </div>
          <Button asChild variant="outline" size="md">
            <Link href="/contact?intent=pilot">
              <span>Talk to the Founders</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <ReadinessBoardSection />

        <div className="overflow-hidden rounded-[12px] border border-[#E5E2DC] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#E5E2DC] bg-[#F3F1ED]">
                  <th scope="col" className="px-4 py-3 font-semibold text-[#171717] w-[48px]">#</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-[#171717]">Capability</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-[#171717]">Target Phase</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-[#171717]">Readiness</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E2DC]">
                {CAPABILITY_MATRIX.map((cap) => (
                  <tr key={cap.id}>
                    <td className="px-4 py-3 font-mono text-[#6B6B6B] tabular-nums">
                      {String(cap.id).padStart(2, "0")}
                    </td>
                    <th scope="row" className="px-4 py-3 font-medium text-[#171717] align-top">
                      <p>{cap.name}</p>
                      <p className="mt-0.5 text-[12px] font-normal text-[#6B6B6B]">{cap.summary}</p>
                    </th>
                    <td className="px-4 py-3 font-mono text-[12px] text-[#525252] whitespace-nowrap align-top">
                      {cap.phaseLabel}
                    </td>
                    <td className="px-4 py-3 align-top">
                      <Badge variant={cap.badgeVariant}>{cap.badgeLabel}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <FinalCtaBanner
        headline="Want to help shape Phase 1?"
        primaryLabel="Apply for Founding Pilot"
        primaryHref="/contact?intent=pilot"
      />
    </div>
  );
}
