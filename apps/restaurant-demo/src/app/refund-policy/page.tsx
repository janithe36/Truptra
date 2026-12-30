import type { Metadata } from "next";
import config from "@/config/restaurant-config.json";

export const metadata: Metadata = {
  title: `Refund & Cancellation Policy (Sample Demo) | ${config.name}`,
  robots: { index: false, follow: false },
};

export default function DemoRefundPolicyPage() {
  return (
    <div className="mx-auto w-full max-w-[820px] px-4 py-12 md:px-6 space-y-6">
      <p className="rounded-[10px] border border-[#B45309]/30 bg-[#FEF3C7] px-4 py-3 text-[13px] font-medium text-[#78350F]">
        Sample Demo Policy Template — Zero online payments are collected on this demo website.
      </p>
      <h1 className="font-heading text-[30px] font-extrabold text-[#1C1917]">Refund &amp; Cancellation Policy (Sample)</h1>
      <p className="text-[15px] leading-[24px] text-[#57534E]">
        Because this storefront template supports Pay at Counter (Pickup) and Cash on Delivery (Local Delivery), diners do not pay online in demo mode. Live restaurants enabling prepaid online UPI/Card payments (Phase 2+ via their own Razorpay merchant account) set explicit cancellation cut-offs before kitchen preparation begins and process refunds directly through their payment gateway.
      </p>
    </div>
  );
}
