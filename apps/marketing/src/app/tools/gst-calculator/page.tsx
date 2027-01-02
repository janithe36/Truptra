import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { GstCalculatorClient } from "@/components/tools/GstCalculatorClient";
import {
  JsonLd,
  buildBreadcrumbJsonLd,
  buildWebApplicationJsonLd,
} from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Free Indian Restaurant GST & POS Cost Calculator | Ziyavo",
  description:
    "Exact integer-paise 5% vs 18% restaurant bill GST splitter plus true annual POS software cost estimator including non-creditable 18% SaaS GST.",
  alternates: { canonical: "/tools/gst-calculator" },
};

export default function GstCalculatorPage() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-12 md:px-6 lg:px-8 lg:py-16 space-y-10">
      <JsonLd
        data={buildWebApplicationJsonLd({
          name: "Ziyavo Indian Restaurant GST & POS Cost Calculator",
          path: "/tools/gst-calculator",
          description:
            "Free browser utility computing 5% vs 18% CGST/SGST restaurant bills and annual POS software costs with 18% GST.",
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "GST & POS Calculator", path: "/tools/gst-calculator" },
        ])}
      />

      <div className="mx-auto max-w-[74ch] text-center space-y-3">
        <Badge variant="available">Free Utility · Zero Signup · Integer-Paise Math</Badge>
        <h1 className="font-heading text-[30px] font-bold leading-[36px] tracking-[-0.025em] text-[#171717] sm:text-[42px] sm:leading-[48px]">
          Indian Restaurant GST &amp; True POS Cost Calculator
        </h1>
        <p className="text-[16px] leading-[25px] text-[#525252]">
          Split 5% standalone or 18% hotel GST bills to the exact paisa, keep service charges optional by default, and see the real annual cash cost of POS add-on bundles plus 18% SaaS GST.
        </p>
      </div>

      <GstCalculatorClient />
    </div>
  );
}
