import Link from "next/link";
import config, { isDemoMode } from "@/config/restaurant-config";
import { PARTY_PACKAGES } from "@/data/parties";

export function SiteFooter() {
  return (
    <div className="w-full">
      <div className="bg-awning-stripe" aria-hidden="true" />
      <footer className="bg-[#8F1D1D] text-[#FFFBF2]">
        <div className="mx-auto w-full max-w-[1280px] px-4 py-12 md:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#FFFBF2] bg-[#EA580C] font-heading text-[16px] font-black text-white"
                >
                  ZK
                </span>
                <div>
                  <p className="font-heading text-[20px] font-black uppercase leading-none">
                    {config.name}
                  </p>
                  <p className="mt-1 text-[13px] font-semibold text-[#FDE68A]">
                    {config.hindiTagline}
                  </p>
                </div>
              </div>
              <p className="max-w-[38ch] text-[13px] leading-[20px] text-[#FECACA]">
                {config.englishTagline}
                {isDemoMode
                  ? " Fictional sample restaurant showcase built to demonstrate Category B storefronts."
                  : ""}
              </p>
              <p className="inline-block rounded-[8px] border border-[#FCA5A5]/40 bg-[#7F1D1D] px-3 py-1.5 font-mono text-[11px] text-[#FDE68A]">
                FSSAI: {config.contact.fssaiLicense}
                {isDemoMode ? " (Sample)" : ""}
              </p>
            </div>

            <div className="space-y-3 lg:col-span-3">
              <h2 className="font-heading text-[12px] font-black uppercase tracking-[0.08em] text-[#FDE68A]">
                Explore
              </h2>
              <ul className="space-y-2 text-[14px] text-[#FEE2E2]">
                <li><Link href="/menu" className="hover:text-white">Full Menu (32 Dishes)</Link></li>
                <li><Link href="/order" className="hover:text-white">Order Direct (0% Markup)</Link></li>
                <li><Link href="/book" className="hover:text-white">Book a Table</Link></li>
                <li><Link href="/visit" className="hover:text-white">Visit &amp; Ambience</Link></li>
              </ul>
            </div>

            <div className="space-y-3 lg:col-span-4">
              <h2 className="font-heading text-[12px] font-black uppercase tracking-[0.08em] text-[#FDE68A]">
                Parties &amp; Occasions
              </h2>
              <ul className="grid grid-cols-1 gap-2 text-[14px] text-[#FEE2E2] sm:grid-cols-2">
                {PARTY_PACKAGES.map((pkg) => (
                  <li key={pkg.slug}>
                    <Link href={`/parties/${pkg.slug}`} className="hover:text-white">
                      {pkg.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-[#FCA5A5]/25 pt-6 text-[13px] text-[#FEE2E2] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/privacy" className="hover:text-white">Privacy</Link>
              <Link href="/terms" className="hover:text-white">Terms</Link>
              <Link href="/refund-policy" className="hover:text-white">Refund Policy</Link>
            </div>
            <p>
              Online menu &amp; ordering powered by{" "}
              <a
                href={config.poweredBy.saasUrl}
                className="font-bold text-[#FDE68A] underline underline-offset-4 hover:text-white"
              >
                {config.poweredBy.label}
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
