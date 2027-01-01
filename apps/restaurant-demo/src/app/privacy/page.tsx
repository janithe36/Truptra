import type { Metadata } from "next";
import config, { demoRobotsMeta, isDemoMode } from "@/config/restaurant-config";

export const metadata: Metadata = {
  title: isDemoMode ? `Privacy Policy (Sample Demo) | ${config.name}` : `Privacy Policy | ${config.name}`,
  robots: demoRobotsMeta,
};

export default function DemoPrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-[820px] px-4 py-12 md:px-6 space-y-6">
      <p className="rounded-[10px] border border-[#B45309]/30 bg-[#FEF3C7] px-4 py-3 text-[13px] font-medium text-[#78350F]">
        Sample Demo Policy Template — To be customized and approved by qualified legal counsel before live restaurant use.
      </p>
      <h1 className="font-heading text-[30px] font-extrabold text-[#1C1917]">
        Privacy Policy{isDemoMode ? " (Sample)" : ""}
      </h1>
      <p className="text-[15px] leading-[24px] text-[#57534E]">
        On a live deployment built with this template, the restaurant (<strong>{config.name}</strong>) operates as the independent <strong>Data Fiduciary</strong> under India&apos;s DPDP Act 2023 &amp; Rules 2025 and as the <strong>Food Business Operator (FBO)</strong> under the FSSAI Act, responsible for diner records, table reservations, food safety, and consent notices. <strong>{config.poweredBy.label}</strong> acts strictly as the technology provider supplying website and menu infrastructure.
      </p>
      <p className="text-[15px] leading-[24px] text-[#57534E]">
        {isDemoMode
          ? "In this fictional demo storefront, all cart, order, and booking interactions stay strictly inside browser memory and are never transmitted or saved to any backend database."
          : "For data access, correction, or erasure requests, contact the restaurant directly at the details listed on the Visit page."}
      </p>
    </div>
  );
}
