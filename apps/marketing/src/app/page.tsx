import { siteConfig } from "@/config/site";
import { UiKitShowcase } from "@/components/phase1/UiKitShowcase";

/**
 * Phase 1 UI Kit verification page.
 * Replaced by the full 11-section Homepage in Phase 2.
 */
export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 py-10 md:px-6 lg:px-8 lg:py-14">
      <div className="mb-10 max-w-[72ch] space-y-3">
        <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.04em] text-[#C94A16]">
          Phase 1 · Design System &amp; Component Workbench
        </p>
        <h1 className="font-heading text-[32px] font-bold leading-[38px] tracking-[-0.025em] text-[#171717] lg:text-[52px] lg:leading-[58px]">
          {siteConfig.brandName} UI Foundation
        </h1>
        <p className="text-[16px] leading-[25px] text-[#525252] lg:text-[18px] lg:leading-[28px]">
          {siteConfig.tagline}
        </p>
      </div>

      <UiKitShowcase />
    </div>
  );
}
