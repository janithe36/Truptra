"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle } from "lucide-react";
import { PRIMARY_NAV_ITEMS } from "@/config/navigation";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { MobileNavDrawer } from "./MobileNavDrawer";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const whatsappUrl = buildWhatsAppUrl();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-[background-color,border-color,box-shadow] duration-150",
          scrolled
            ? "border-b border-[#E5E2DC] bg-[#FAF9F7]/92 backdrop-blur-md shadow-[0_1px_8px_rgba(23,23,23,0.05)]"
            : "border-b border-transparent bg-[#FAF9F7]/85",
        )}
      >
        <div className="mx-auto flex h-[60px] lg:h-[68px] w-full max-w-[1280px] items-center justify-between gap-3 px-4 md:px-6 lg:px-8">
          <Link
            href="/"
            aria-label={`${siteConfig.brandName} home`}
            className="shrink-0 rounded-[6px] py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C94A16]"
          >
            <BrandLogo showTag />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const baseHref = item.href.split("#")[0] ?? item.href;
              const isActive =
                item.href.includes("#")
                  ? false
                  : pathname === baseHref || pathname.startsWith(`${baseHref}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative inline-flex min-h-[44px] items-center rounded-[8px] px-3 text-[14px] font-medium whitespace-nowrap transition-colors",
                    isActive
                      ? "text-[#171717] font-semibold"
                      : "text-[#525252] hover:bg-[#F3F1ED] hover:text-[#171717]",
                  )}
                >
                  {item.label}
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1.5 left-3 right-3 h-[2px] rounded-full bg-[#C94A16]"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Desktop actions (no dead Sign In button while app.[domain] is unbuilt) */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] px-3 text-[14px] font-semibold text-[#15803D] transition-colors hover:bg-[#DCFCE7]/60 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            ) : (
              <Link
                href="/contact?channel=whatsapp"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] px-3 text-[14px] font-semibold text-[#525252] transition-colors hover:bg-[#F3F1ED] hover:text-[#171717] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </Link>
            )}
            <Button asChild variant="primary" size="md">
              <Link href="/contact?intent=demo">Book Demo</Link>
            </Button>
          </div>

          {/* Mobile controls: compact Demo pill + 44x44 menu trigger */}
          <div className="flex items-center gap-2 lg:hidden shrink-0">
            <Button asChild variant="primary" size="sm" className="min-h-[38px] px-3">
              <Link href="/demo">Demo</Link>
            </Button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[8px] border border-[#E5E2DC] bg-white text-[#171717] hover:bg-[#F3F1ED] cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavDrawer open={drawerOpen} onOpenChange={setDrawerOpen} />
    </>
  );
}
