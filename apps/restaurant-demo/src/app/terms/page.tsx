import type { Metadata } from "next";
import config from "@/config/restaurant-config.json";

export const metadata: Metadata = {
  title: `Terms & Allergen Notice (Sample Demo) | ${config.name}`,
  robots: { index: false, follow: false },
};

export default function DemoTermsPage() {
  return (
    <div className="mx-auto w-full max-w-[820px] px-4 py-12 md:px-6 space-y-6">
      <p className="rounded-[10px] border border-[#B45309]/30 bg-[#FEF3C7] px-4 py-3 text-[13px] font-medium text-[#78350F]">
        Sample Demo Policy Template — No real orders or contracts are created here.
      </p>
      <h1 className="font-heading text-[30px] font-extrabold text-[#1C1917]">Terms &amp; Allergen Disclosure (Sample)</h1>
      <p className="text-[15px] leading-[24px] text-[#57534E]">
        For live restaurants using this storefront template, the restaurant itself remains solely responsible for FSSAI licensing ({config.contact.fssaiLicense} placeholder here), food preparation hygiene, dietary markers (Pure Veg / Jain), allergen accuracy (Dairy, Nuts, Gluten, Soy), GST invoicing, and order fulfillment.
      </p>
      <p className="text-[15px] leading-[24px] text-[#57534E]">
        Menu photos and prices on this site are fictional samples for software showcase purposes.
      </p>
    </div>
  );
}
