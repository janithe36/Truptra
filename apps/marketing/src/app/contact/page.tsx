import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/Badge";
import { ContactPageClient } from "@/components/sections/ContactPageClient";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Founders & Founding Pilot Application | Truptra",
  description:
    "Book a 15-minute walkthrough, apply for the Founding Pilot Cohort, or send a general inquiry directly to the builders—reply within 1 business day.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 py-12 md:px-6 lg:px-8 lg:py-16 space-y-10">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <div className="max-w-[70ch] space-y-3">
        <Badge variant="available">Direct Builder Response · Within 1 Business Day</Badge>
        <h1 className="font-heading text-[30px] font-bold leading-[36px] tracking-[-0.025em] text-[#171717] sm:text-[42px] sm:leading-[48px]">
          Talk directly to the team building {siteConfig.brandName}.
        </h1>
        <p className="text-[16px] leading-[25px] text-[#525252]">
          We reply within one business day—no outsourced call centers, no hard sales pitch, and candid advice if another tool fits your venue better today.
        </p>
      </div>

      <ContactPageClient />
    </div>
  );
}
