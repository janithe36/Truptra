import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Accessibility, Car, Clock, MapPin, Phone } from "lucide-react";
import config, { demoRobotsMeta, isDemoMode } from "@/config/restaurant-config";

export const metadata: Metadata = {
  title: isDemoMode
    ? `Visit & Ambience (Demo) | ${config.name}`
    : `Visit & Ambience | ${config.name}`,
  robots: demoRobotsMeta,
};

export default function VisitPage() {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 py-12 md:px-6 lg:px-8 space-y-12">
      <div className="max-w-[70ch] space-y-2">
        <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#B84214]">
          Ambience, Hours &amp; Accessibility
        </p>
        <h1 className="font-heading text-[32px] font-extrabold leading-[38px] text-[#1C1917] sm:text-[42px]">
          Visit {config.name} (Sample Demo Location)
        </h1>
        <p className="text-[15px] text-[#57534E]">
          Fictional showcase details illustrating how local restaurants present directions, senior-friendly seating, parking, and hours.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-[20px] border border-[#E8DDD0] aspect-[16/10]">
          <Image
            src="/images/hero-dining-hall.jpg"
            alt="AC family dining hall (sample demo image)"
            width={960}
            height={600}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="overflow-hidden rounded-[20px] border border-[#E8DDD0] aspect-[16/10]">
          <Image
            src="/images/garden-deck.jpg"
            alt="Garden deck courtyard seating (sample demo image)"
            width={960}
            height={600}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-[16px] border border-[#E8DDD0] bg-white p-6 space-y-3">
          <MapPin className="h-5 w-5 text-[#B84214]" aria-hidden="true" />
          <h2 className="font-heading text-[18px] font-bold text-[#1C1917]">Sample Address</h2>
          <p className="text-[14px] leading-[21px] text-[#57534E]">{config.contact.address}</p>
          <p className="inline-flex items-center gap-2 font-mono text-[13px] font-semibold text-[#1C1917]">
            <Phone className="h-4 w-4 text-[#B84214]" aria-hidden="true" />
            {config.contact.phoneDisplay}
          </p>
          {config.contact.mapsQueryUrl ? (
            <a
              href={config.contact.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex text-[13px] font-bold text-[#B84214] hover:underline"
            >
              Open in Google Maps →
            </a>
          ) : null}
        </div>

        <div className="rounded-[16px] border border-[#E8DDD0] bg-white p-6 space-y-3">
          <Clock className="h-5 w-5 text-[#B84214]" aria-hidden="true" />
          <h2 className="font-heading text-[18px] font-bold text-[#1C1917]">Opening Hours (Sample)</h2>
          <ul className="space-y-2 text-[14px]">
            {config.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-2">
                <span className="text-[#57534E]">{h.days}</span>
                <span className="font-mono text-[13px] font-semibold text-[#1C1917]">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[16px] border border-[#E8DDD0] bg-white p-6 space-y-3">
          <div className="flex items-center gap-2">
            <Accessibility className="h-5 w-5 text-[#15803D]" aria-hidden="true" />
            <Car className="h-5 w-5 text-[#B84214]" aria-hidden="true" />
          </div>
          <h2 className="font-heading text-[18px] font-bold text-[#1C1917]">Elders &amp; Parking</h2>
          <p className="text-[14px] leading-[21px] text-[#57534E]">
            Step-free ground-floor booths beside the main entrance for senior citizens and strollers, plus dedicated two-wheeler and family car parking in the sample layout.
          </p>
          <Link href="/book" className="inline-flex text-[14px] font-bold text-[#B84214] hover:underline">
            Reserve Ground Floor Table →
          </Link>
        </div>
      </div>
    </div>
  );
}
