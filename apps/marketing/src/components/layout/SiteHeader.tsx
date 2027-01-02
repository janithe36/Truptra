"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle } from "lucide-react";
import { PRIMARY_NAV_ITEMS } from "@/config/navigation";
import { buildWhatsAppUrl } from "@/config/site";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/ui/BrandLogo";

const MobileNavDrawer = dynamic(
  () => import("./MobileNavDrawer").then((mod) => mod.MobileNavDrawer),
  { ssr: false },
);

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [drawerMounted, setDrawerMounted] = React.useState(false);
  const menuBtnRef = React.useRef<HTMLButtonElement | null>(null);
  const whatsappUrl = buildWhatsAppUrl();

  const handleOpenDrawer = () => {
    setDrawerMounted(true);
    setDrawerOpen(true);
  };

  const handleDrawerOpenChange = (open: boolean) => {
    setDrawerOpen(open);
    if (!open) {
      requestAnimationFrame(() => menuBtnRef.current?.focus());
    }
  };

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Seamless transparent header directly over the sunburst orange hero at y=0 on "/"
  const overHero = pathname === "/" && !scrolled;

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-[background-color,border-color,box-shadow] duration-150",
          overHero
            ? "border-b border-transparent bg-[#C94A16]/15"
            : "border-b-2 border-[#171717]/15 bg-[#F7EEDB]/95 backdrop-blur-md shadow-[0_2px_10px_rgba(23,23,23,0.06)]",
        )}
      >
        <div className="mx-auto flex h-[60px] lg:h-[68px] w-full max-w-[1320px] items-center justify-between gap-3 px-4 md:px-6 lg:px-8">
          <Link
            href="/"
            className="shrink-0 rounded-[6px] py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B841]"
          >
            <BrandLogo showTag tone={overHero ? "dark" : "light"} />
            <span className="sr-only"> home</span>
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
                    "relative inline-flex min-h-[40px] items-center rounded-full px-3.5 text-[14px] font-semibold whitespace-nowrap transition-colors",
                    overHero
                      ? isActive
                        ? "bg-white/25 text-white"
                        : "text-white/95 hover:bg-white/15 hover:text-white"
                      : isActive
                        ? "bg-[#E6D9BE] text-[#171717]"
                        : "text-[#44403C] hover:bg-[#EFE4CC] hover:text-[#171717]",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop actions (no dead Sign In button while the Restaurant OS app is pre-launch) */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex min-h-[40px] items-center gap-1.5 rounded-full border-2 px-4 text-[13px] font-bold transition-transform hover:-translate-y-0.5 whitespace-nowrap",
                  overHero
                    ? "border-white/90 bg-white/15 text-white hover:bg-white/25"
                    : "border-[#171717] bg-[#FFFBF2] text-[#15803D]",
                )}
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            ) : (
              <Link
                href="/contact?channel=whatsapp"
                className={cn(
                  "inline-flex min-h-[40px] items-center gap-1.5 rounded-full border-2 px-4 text-[13px] font-bold transition-transform hover:-translate-y-0.5 whitespace-nowrap",
                  overHero
                    ? "border-white/90 bg-white/15 text-white hover:bg-white/25"
                    : "border-[#171717] bg-[#FFFBF2] text-[#171717]",
                )}
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </Link>
            )}
            <Link
              href="/contact?intent=demo"
              className="inline-flex min-h-[40px] items-center rounded-full border-2 border-[#171717] bg-[#F5B841] px-5 text-[13px] font-extrabold uppercase tracking-[0.02em] text-[#171717] retro-shadow-sm transition-transform hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
            >
              Book Demo
            </Link>
          </div>

          {/* Mobile controls: compact Demo pill + 44x44 menu trigger */}
          <div className="flex items-center gap-2 lg:hidden shrink-0">
            <Link
              href="/demo"
              className="inline-flex min-h-[38px] items-center rounded-full border-2 border-[#171717] bg-[#F5B841] px-3.5 text-[12px] font-extrabold uppercase text-[#171717] retro-shadow-sm whitespace-nowrap"
            >
              Demo
            </Link>
            <button
              ref={menuBtnRef}
              type="button"
              onClick={handleOpenDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className={cn(
                "inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border-2 cursor-pointer",
                overHero
                  ? "border-white bg-white/15 text-white"
                  : "border-[#171717] bg-white text-[#171717]",
              )}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {drawerMounted ? (
        <MobileNavDrawer open={drawerOpen} onOpenChange={handleDrawerOpenChange} />
      ) : null}
    </>
  );
}
