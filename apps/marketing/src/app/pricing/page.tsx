import type { Metadata } from "next";
import { PRICING_FAQS } from "@/data/faqs";
import { Badge } from "@/components/ui/Badge";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PricingPageClient } from "@/components/sections/PricingPageClient";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";
import {
  JsonLd,
  buildBreadcrumbJsonLd,
  buildFaqPageJsonLd,
} from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Indicative Pricing & 18% GST Outlay Breakdown | Ziyavo",
  description:
    "Transparent per-outlet Indian restaurant SaaS pricing with pre-GST and +18% GST totals, 0% dine-in commission, and pass-through rate disclosures.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <div className="w-full">
      <JsonLd data={buildFaqPageJsonLd(PRICING_FAQS)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ])}
      />
      <section className="mx-auto w-full max-w-[1280px] px-4 py-12 md:px-6 lg:px-8 lg:py-16 space-y-10">
        <div className="mx-auto max-w-[72ch] text-center space-y-3">
          <Badge variant="planned">Indicative Pre-Launch Pricing — Subject to Pilot Validation</Badge>
          <h1 className="font-heading text-[30px] font-bold leading-[36px] tracking-[-0.025em] text-[#171717] sm:text-[42px] sm:leading-[48px]">
            Transparent pricing without per-order commissions or hidden bundle fees.
          </h1>
          <p className="text-[16px] leading-[25px] text-[#525252]">
            Counter UPI carries ₹0 MDR directly to your bank. Online Razorpay payments (Phase 2) use your own verified merchant account so payouts settle directly to you—never held in our float.{" "}
            <a
              href="/tools/gst-calculator"
              className="font-semibold text-[#A93B0E] underline underline-offset-4 hover:text-[#171717]"
            >
              Open free GST &amp; POS Cost Calculator →
            </a>
          </p>
        </div>

        <PricingPageClient />
      </section>

      <section
        aria-labelledby="pricing-faq-heading"
        className="mx-auto w-full max-w-[768px] px-4 py-10 md:px-6 space-y-6"
      >
        <h2
          id="pricing-faq-heading"
          className="text-center font-heading text-[24px] font-bold leading-[30px] tracking-[-0.02em] text-[#171717]"
        >
          Pricing &amp; GST Questions
        </h2>
        <FaqAccordion items={PRICING_FAQS} defaultValue="indicative-pricing" />
      </section>

      <FinalCtaBanner
        headline="Interested in Founding Pilot terms?"
        primaryLabel="Apply for Founding Pilot"
        primaryHref="/contact?intent=pilot"
      />
    </div>
  );
}
