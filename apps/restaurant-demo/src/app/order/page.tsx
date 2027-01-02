import type { Metadata } from "next";
import config, { demoRobotsMeta, isDemoMode } from "@/config/restaurant-config";
import { OrderClient } from "@/components/OrderClient";

export const metadata: Metadata = {
  title: isDemoMode ? `Direct Ordering Demo | ${config.name}` : `Order Direct | ${config.name}`,
  robots: demoRobotsMeta,
};

export default function OrderPage() {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 py-10 md:px-6 lg:px-8 space-y-6">
      <div className="max-w-[70ch] space-y-2">
        <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#B84214]">
          Commission-Free Direct Ordering · Simulation
        </p>
        <h1 className="font-heading text-[30px] font-extrabold leading-[36px] tracking-[-0.02em] text-[#1C1917] sm:text-[40px]">
          Order directly at exact dine-in menu prices.
        </h1>
        <p className="text-[15px] text-[#57534E]">
          Test Pickup vs. Local Delivery, pincode radius validation, ₹250 minimum delivery check, and integer-paise 5% GST calculation. No real order or payment occurs.
        </p>
      </div>
      <OrderClient />
    </div>
  );
}
