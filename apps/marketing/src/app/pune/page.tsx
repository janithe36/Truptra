import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChefHat, MapPin, MonitorSmartphone, QrCode } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Pune Founding Pilot for Cafes & Dine-In | Ziyavo",
  description:
    "Hands-on early-access Restaurant OS pilot for Pune cafes, brewpubs, and 15–60 table casual dining outlets across Baner, Wakad, KP & Viman Nagar.",
  alternates: { canonical: "/pune" },
};

const PUNE_HIGHLIGHTS = [
  {
    icon: QrCode,
    title: "Optional Zero-Login QR + 3-Tap Waiter App",
    body: "Keep printed menus for family tables and older guests while younger groups order via instant zero-login QR — zero forced phone numbers.",
  },
  {
    icon: ChefHat,
    title: "Multi-Station KDS (Tandoor / Curry / Bar / Drinks)",
    body: "Route brewpub bar tickets separately from Tandoor and hot kitchen prep on high-contrast matte dark-mode screens.",
  },
  {
    icon: MonitorSmartphone,
    title: "Runs on Tablets & 80mm Printers You Already Own",
    body: "Zero proprietary hardware bundles. Use your existing counter PC, Android tablets, staff phones, and USB/LAN thermal printers.",
  },
  {
    icon: CheckCircle2,
    title: "Hands-On Founder Onboarding in Pune",
    body: "In-person menu digitization, staff dry-run before Friday rush, and direct builder WhatsApp support for the first 10 Founding Pilot outlets.",
  },
] as const;

export default function PunePilotPage() {
  return (
    <div className="w-full">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Pune Founding Pilot", path: "/pune" },
        ])}
      />

      <section className="bg-sunburst-orange border-b-2 border-[#171717] py-14 text-white lg:py-20">
        <div className="mx-auto w-full max-w-[1160px] px-4 md:px-6 lg:px-8 space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#171717] bg-[#FFFBF2] px-3.5 py-1 font-mono text-[11px] font-bold uppercase text-[#15803D] retro-shadow-sm">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {siteConfig.placeholders.pilotCohortLimit}
          </span>
          <h1 className="max-w-[22ch] font-heading text-[34px] font-black uppercase leading-[38px] tracking-[-0.025em] retro-display-shadow sm:text-[50px] sm:leading-[52px]">
            Built for Pune&apos;s busy cafes, brewpubs &amp; family dining rooms.
          </h1>
          <p className="max-w-[60ch] text-[16px] leading-[25px] text-white/95">
            We are partnering directly with 15–60 table casual dining outlets, specialty cafés, and brewpubs across Pune to validate Phase 1 floor-to-kitchen workflows hands-on. Zero fabricated outlet counts — early access is genuinely open right now.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/contact?intent=pilot"
              className="marigold-glow inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-[#171717] bg-[#F5B841] px-6 text-[14px] font-black uppercase text-[#171717]"
            >
              <span>Apply for Founding Pilot</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link
              href="/demo"
              className="inline-flex min-h-[48px] items-center rounded-full border-2 border-[#171717] bg-[#FFFBF2] px-6 text-[14px] font-bold text-[#171717] retro-shadow-sm"
            >
              Try Live Table 05 Demo
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1160px] px-4 py-14 md:px-6 lg:px-8 space-y-10">
        <div className="space-y-3">
          <p className="font-mono text-[12px] font-bold uppercase tracking-[0.06em] text-[#A93B0E]">
            Priority Pune Corridors
          </p>
          <div className="flex flex-wrap gap-2">
            {siteConfig.placeholders.pilotCorridors.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#171717] bg-[#FFFBF2] px-4 py-1.5 font-heading text-[13px] font-bold text-[#171717] retro-shadow-sm"
              >
                <MapPin className="h-3.5 w-3.5 text-[#C2410C]" aria-hidden="true" />
                <span>{area}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {PUNE_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="space-y-3 border-2 border-[#171717]">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#171717]/20 bg-[#FFF3ED] text-[#C2410C]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="font-heading text-[19px] font-bold text-[#171717]">
                  {item.title}
                </h2>
                <p className="text-[14px] leading-[22px] text-[#525252]">{item.body}</p>
              </Card>
            );
          })}
        </div>

        <div className="rounded-[18px] border-2 border-[#171717] bg-[#FFF3ED] p-6 sm:p-8 space-y-4 retro-shadow">
          <Badge variant="available">Founding Pilot Terms</Badge>
          <h2 className="font-heading text-[24px] font-bold text-[#171717]">
            {siteConfig.placeholders.pilotCohortLimit}
          </h2>
          <p className="text-[15px] leading-[24px] text-[#171717]">
            {siteConfig.placeholders.pilotOfferTerms}.
          </p>
          <p className="text-[13px] leading-[20px] text-[#525252]">
            Honest fit note: If your outlet runs primarily on Swiggy/Zomato delivery (70%+ of orders), direct aggregator sync sits on our Phase 4+ roadmap — we&apos;ll candidly tell you to wait rather than waste your week.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Button asChild variant="primary" size="md">
              <Link href="/contact?intent=pilot">
                <span>Apply Now (Takes 60s)</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="md">
              <Link href="/tools/gst-calculator">Free GST &amp; POS Calculator</Link>
            </Button>
          </div>
        </div>
      </section>

      <FinalCtaBanner
        headline="See Ziyavo on Your Own Menu"
        subtext="Book a 15-minute walkthrough—or share a photo of your printed menu on WhatsApp and we will preload 10 of your own dishes for a live floor-to-kitchen demo."
        primaryLabel="Apply for Pune Pilot"
        primaryHref="/contact?intent=pilot"
      />
    </div>
  );
}
