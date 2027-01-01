import type { Metadata } from "next";
import config, { demoRobotsMeta, isDemoMode } from "@/config/restaurant-config";
import { MenuBrowserClient } from "@/components/MenuBrowserClient";

export const metadata: Metadata = {
  title: isDemoMode ? `Full Menu (Sample Demo) | ${config.name}` : `Full Menu | ${config.name}`,
  robots: demoRobotsMeta,
};

export default function MenuPage() {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 py-10 md:px-6 lg:px-8 space-y-6">
      <div className="max-w-[70ch] space-y-2">
        <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#B84214]">
          Sample POS-Synced Menu · 9 Categories
        </p>
        <h1 className="font-heading text-[30px] font-extrabold leading-[36px] tracking-[-0.02em] text-[#1C1917] sm:text-[40px] sm:leading-[46px]">
          Fresh vegetarian favourites — Half &amp; Full INR pricing.
        </h1>
        <p className="text-[15px] leading-[24px] text-[#57534E]">
          Two dishes (Kashmiri Pulao &amp; Kesar Rasmalai) are intentionally marked <strong>86 · SOLD OUT TODAY</strong> to demonstrate how real-time POS availability sync works on restaurant websites.
        </p>
      </div>

      <MenuBrowserClient />
    </div>
  );
}
