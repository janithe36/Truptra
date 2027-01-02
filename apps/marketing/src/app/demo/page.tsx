import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SimulationBanner } from "@/components/ui/DeviceFrame";
import { SandboxLazyLoader } from "@/components/demo/SandboxLazyLoader";
import { LeadCaptureForm } from "@/components/forms/LeadCaptureForm";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Interactive 8-Module Restaurant OS Sandbox | Ziyavo OS",
  description:
    "Click through Ziyavo's cross-synchronized POS, QR, KDS, Floor Map, Waiter, Analytics, CRM, and Inventory sandbox—zero signup, sample data only.",
  alternates: { canonical: "/demo" },
};

export default function DemoPage() {
  const menuPhotoWa = buildWhatsAppUrl(siteConfig.menuPhotoWhatsAppMessage);

  return (
    <div className="w-full">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Interactive Demo", path: "/demo" },
        ])}
      />
      <div className="w-full border-b border-[#E5E2DC] bg-white">
        <SimulationBanner
          readinessLabel="Zero Signup Gate · All 8 Modules Live"
          readinessVariant="available"
          className="justify-center sm:justify-between px-4 lg:px-8"
        />
      </div>

      <section className="mx-auto w-full max-w-[1340px] px-4 py-10 md:px-6 lg:px-8 lg:py-12 space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[72ch] space-y-2.5">
            <Badge variant="simulation">Zaika Spice Kitchen — Sample Outlet</Badge>
            <h1 className="font-heading text-[30px] font-bold leading-[36px] tracking-[-0.025em] text-[#171717] sm:text-[38px] sm:leading-[44px]">
              Try the full dine-in loop in your browser
            </h1>
            <p className="text-[15px] leading-[24px] text-[#525252]">
              No signup form, no sales gate—sample restaurant data only. Order on Table 05 inside QR Ordering, cook it on Dark-Mode KDS, toggle 86 Sold Out, and settle the integer-paise GST bill on Counter POS.
            </p>
          </div>
          <Button asChild variant="primary" size="md" className="shrink-0">
            <Link href="/contact?intent=demo">
              <span>Book 15-Min Walkthrough</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <SandboxLazyLoader initialTab="pos" fullscreen />

        {/* High-converting Menu-Photo Walkthrough CTA + compact form below sandbox */}
        <section
          aria-labelledby="demo-walkthrough-heading"
          className="mx-auto mt-8 max-w-[820px] rounded-[16px] border-2 border-[#171717] bg-white p-6 sm:p-8 space-y-5 retro-shadow"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#A93B0E]">
                Personalized Live Walkthrough
              </p>
              <h2
                id="demo-walkthrough-heading"
                className="font-heading text-[24px] font-bold text-[#171717]"
              >
                See {siteConfig.brandName} on Your Own Menu
              </h2>
              <p className="max-w-[60ch] text-[14px] leading-[21px] text-[#525252]">
                Book a 15-minute walkthrough—or share a photo of your printed menu on WhatsApp and we will preload 10 of your own dishes for a live floor-to-kitchen demo.
              </p>
            </div>
            {menuPhotoWa ? (
              <Button asChild variant="whatsapp" size="md" className="shrink-0">
                <a href={menuPhotoWa} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Send Menu Photo</span>
                </a>
              </Button>
            ) : (
              <Button asChild variant="outline" size="md" className="shrink-0">
                <Link href="/contact?channel=whatsapp">
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp on Launch</span>
                </Link>
              </Button>
            )}
          </div>
          <LeadCaptureForm intent="DEMO" compact idPrefix="demo-walkthrough" />
        </section>
      </section>
    </div>
  );
}
