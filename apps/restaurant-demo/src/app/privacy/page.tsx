import type { Metadata } from "next";
import config from "@/config/restaurant-config.json";

export const metadata: Metadata = {
  title: `Privacy Policy (Sample Demo) | ${config.name}`,
  robots: { index: false, follow: false },
};

export default function DemoPrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-[820px] px-4 py-12 md:px-6 space-y-6">
      <p className="rounded-[10px] border border-[#B45309]/30 bg-[#FEF3C7] px-4 py-3 text-[13px] font-medium text-[#78350F]">
        Sample Demo Policy Template — To be customized and approved by qualified legal counsel before live restaurant use.
      </p>
      <h1 className="font-heading text-[30px] font-extrabold text-[#1C1917]">Privacy Policy (Sample)</h1>
      <p className="text-[15px] leading-[24px] text-[#57534E]">
        On a live deployment built with this template, the restaurant operates as the independent <strong>Data Fiduciary</strong> under India&apos;s DPDP Act 2023 &amp; Rules 2025, responsible for diner records, table reservations, and consent notices. <strong>{config.poweredBy.label}</strong> acts strictly as the technology processor providing website and menu infrastructure.
      </p>
      <p className="text-[15px] leading-[24px] text-[#57534E]">
        In this fictional demo storefront, all cart, order, and booking interactions stay strictly inside browser memory and are never transmitted or saved to any backend database.
      </p>
    </div>
  );
}
