import type { Metadata } from "next";
import config, { demoRobotsMeta, isDemoMode } from "@/config/restaurant-config";

export const metadata: Metadata = {
  title: isDemoMode
    ? `Terms & Allergen Notice (Sample Demo) | ${config.name}`
    : `Terms & Allergen Notice | ${config.name}`,
  robots: demoRobotsMeta,
};

export default function DemoTermsPage() {
  return (
    <div className="mx-auto w-full max-w-[820px] px-4 py-12 md:px-6 space-y-6">
      <p className="rounded-[10px] border border-[#B45309]/30 bg-[#FEF3C7] px-4 py-3 text-[13px] font-medium text-[#78350F]">
        Sample Demo Policy Template — No real orders or contracts are created here.
      </p>
      <h1 className="font-heading text-[30px] font-extrabold text-[#1C1917]">
        Terms &amp; Allergen Disclosure{isDemoMode ? " (Sample)" : ""}
      </h1>
      <p className="text-[15px] leading-[24px] text-[#57534E]">
        For live restaurants using this storefront template, the restaurant (<strong>{config.name}</strong>) acts as the independent <strong>Data Fiduciary</strong> and <strong>Food Business Operator (FBO)</strong>, solely responsible for FSSAI licensing ({config.contact.fssaiLicense}{isDemoMode ? " sample placeholder" : ""}), food preparation hygiene, dietary markers (Veg / Non-Veg / Egg / Jain), allergen accuracy (Dairy, Nuts, Gluten, Soy), GST invoicing, and order fulfillment. <strong>{config.poweredBy.label}</strong> operates strictly as the technology provider.
      </p>
      <p className="text-[15px] leading-[24px] text-[#57534E]">
        {isDemoMode
          ? "Menu photos and prices on this site are fictional samples for software showcase purposes."
          : "Menu availability, prices, and preparation notes are confirmed by the restaurant at order acceptance."}
      </p>
    </div>
  );
}
