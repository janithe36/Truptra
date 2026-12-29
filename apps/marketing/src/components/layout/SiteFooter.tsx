import Link from "next/link";
import { FOOTER_COLUMNS } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#E5E2DC] bg-[#F3F1ED]">
      <div className="mx-auto w-full max-w-[1280px] px-4 py-12 md:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              aria-label={`${siteConfig.brandName} home`}
              className="inline-flex rounded-[6px]"
            >
              <BrandLogo showTag />
            </Link>
            <p className="max-w-[34ch] text-[14px] leading-[22px] text-[#525252]">
              {siteConfig.tagline}
            </p>
            <p className="text-[12px] font-medium leading-[18px] text-[#6B6B6B]">
              Pronounced <span className="font-mono text-[#171717]">{siteConfig.pronunciation}</span> · Built for Indian dine-in hospitality.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading} className="space-y-3">
                <h2 className="font-heading text-[13px] font-bold uppercase tracking-[0.04em] text-[#171717]">
                  {column.heading}
                </h2>
                <ul className="space-y-2">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-[28px] items-center text-[14px] leading-[20px] text-[#525252] transition-colors hover:text-[#C94A16]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-[#E5E2DC] pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] leading-[20px] text-[#525252]">
            {siteConfig.footerNotice}
          </p>
          <p className="font-mono text-[12px] leading-[18px] text-[#6B6B6B] shrink-0">
            © 2026 {siteConfig.placeholders.legalEntityName}
          </p>
        </div>
      </div>
    </footer>
  );
}
