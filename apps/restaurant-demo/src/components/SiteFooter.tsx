import Link from "next/link";
import { MapPin, Clock, Phone } from "lucide-react";
import config from "@/config/restaurant-config.json";
import { PARTY_PACKAGES } from "@/data/parties";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#E8DDD0] bg-[#1C1917] text-[#F5F5F4]">
      <div className="mx-auto w-full max-w-[1280px] px-4 py-12 md:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <p className="font-heading text-[22px] font-extrabold tracking-[-0.02em] text-white">
              {config.name}
            </p>
            <p className="text-[15px] font-medium text-[#FDBA74]">{config.hindiTagline}</p>
            <p className="text-[13px] leading-[20px] text-[#D6D3D1]">
              {config.englishTagline}
            </p>
            <p className="rounded-[8px] border border-[#44403C] bg-[#292524] px-3 py-2 font-mono text-[11px] text-[#FDE68A]">
              FSSAI: {config.contact.fssaiLicense} (Sample Placeholder)
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-[13px] font-bold uppercase tracking-[0.05em] text-[#FDBA74]">
              Explore &amp; Order
            </h2>
            <ul className="space-y-2 text-[14px] text-[#D6D3D1]">
              <li><Link href="/menu" className="hover:text-white">Full Menu</Link></li>
              <li><Link href="/order" className="hover:text-white">Direct Pickup / Delivery</Link></li>
              <li><Link href="/book" className="hover:text-white">Book a Table</Link></li>
              <li><Link href="/visit" className="hover:text-white">Ambience &amp; Visit</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-[13px] font-bold uppercase tracking-[0.05em] text-[#FDBA74]">
              Parties &amp; Occasions
            </h2>
            <ul className="space-y-2 text-[14px] text-[#D6D3D1]">
              {PARTY_PACKAGES.map((pkg) => (
                <li key={pkg.slug}>
                  <Link href={`/parties/${pkg.slug}`} className="hover:text-white">
                    {pkg.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-[13px] font-bold uppercase tracking-[0.05em] text-[#FDBA74]">
              Sample Visit Info
            </h2>
            <ul className="space-y-2.5 text-[13px] leading-[19px] text-[#D6D3D1]">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FDBA74]" aria-hidden="true" />
                <span>{config.contact.address}</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FDBA74]" aria-hidden="true" />
                <span className="font-mono">{config.contact.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FDBA74]" aria-hidden="true" />
                <span>Mon–Thu 12–10:30 PM · Fri–Sun 12–11:30 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#44403C] pt-6 text-[13px] text-[#D6D3D1] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
            <Link href="/refund-policy" className="hover:text-white">Refund Policy</Link>
          </div>
          <p>
            Online menu &amp; ordering powered by{" "}
            <a
              href={config.poweredBy.saasUrl}
              className="font-semibold text-[#FDBA74] underline-offset-4 hover:underline"
            >
              {config.poweredBy.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
