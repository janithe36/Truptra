import type { Metadata } from "next";
import config, { demoRobotsMeta, isDemoMode } from "@/config/restaurant-config";
import { BookTableClient } from "@/components/BookTableClient";

export const metadata: Metadata = {
  title: isDemoMode ? `Book a Table (Demo) | ${config.name}` : `Book a Table | ${config.name}`,
  robots: demoRobotsMeta,
};

export default function BookPage() {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 py-10 md:px-6 lg:px-8 space-y-6">
      <div className="mx-auto max-w-[760px] space-y-2 text-center">
        <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#B84214]">
          Family Booth &amp; Group Seating · Demo
        </p>
        <h1 className="font-heading text-[30px] font-extrabold leading-[36px] text-[#1C1917] sm:text-[40px]">
          Reserve a table in seconds
        </h1>
        <p className="text-[15px] text-[#57534E]">
          Choose AC Family Hall, Twinkling Garden Deck, or Senior-Friendly Ground Floor seating. Fictional demo flow only.
        </p>
      </div>
      <BookTableClient />
    </div>
  );
}
