"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Menu, ShoppingBag, X } from "lucide-react";
import config from "@/config/restaurant-config.json";
import { getCartCount, useCartStore } from "@/store/cart";
import { cn } from "@/lib/utils";
import { CartDrawer } from "./CartDrawer";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Parties", href: "/parties" },
  { label: "Ambience", href: "/#ambience" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Visit", href: "/visit" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const items = useCartStore((s) => s.items);
  const setDrawerOpen = useCartStore((s) => s.setDrawerOpen);
  const count = getCartCount(items);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Seamless transparent header over the sunburst orange hero at y=0 on "/"
  const overHero = pathname === "/" && !scrolled;

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 transition-colors duration-100",
          overHero
            ? "border-b border-transparent bg-[#EA580C]/20"
            : "border-b-2 border-[#1C1917]/10 bg-[#F7EEDB]/95 backdrop-blur-md",
        )}
      >
        <div className="mx-auto flex h-[68px] w-full max-w-[1320px] items-center justify-between gap-3 px-4 md:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <span
              aria-hidden="true"
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full border-2 font-heading text-[15px] font-black transition-colors",
                overHero
                  ? "border-white bg-white text-[#EA580C] shadow-[2px_2px_0_#1C1917]"
                  : "border-[#EA580C] bg-white text-[#EA580C] shadow-[2px_2px_0_#1C1917]",
              )}
            >
              ZK
            </span>
            <span className="flex flex-col">
              <span
                className={cn(
                  "font-heading text-[18px] font-black uppercase leading-none tracking-[-0.02em] transition-colors",
                  overHero ? "text-white drop-shadow-[1px_1px_0_#1C1917]" : "text-[#1C1917]",
                )}
              >
                {config.shortName} Spice
              </span>
              <span
                className={cn(
                  "mt-1 hidden sm:inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.04em] transition-colors",
                  overHero ? "text-[#FEF08A]" : "text-[#15803D]",
                )}
              >
                <span
                  className={cn(
                    "inline-flex h-3 w-3 items-center justify-center border bg-white",
                    overHero ? "border-[#1C1917]" : "border-[#15803D]",
                  )}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" />
                </span>
                Pure Veg Family Restaurant
              </span>
            </span>
          </Link>

          <nav aria-label="Restaurant navigation" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : !link.href.includes("#") &&
                    (pathname === link.href || pathname.startsWith(`${link.href}/`));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-[38px] items-center rounded-full px-3.5 text-[14px] font-semibold transition-colors whitespace-nowrap",
                    overHero
                      ? active
                        ? "bg-white/25 text-white"
                        : "text-white/95 hover:bg-white/15 hover:text-white"
                      : active
                        ? "bg-[#E6D9BE] text-[#1C1917]"
                        : "text-[#44403C] hover:bg-[#EFE4CC] hover:text-[#1C1917]",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={`Open order bag (${count} items)`}
              className={cn(
                "relative inline-flex h-[40px] items-center gap-1.5 rounded-full border-2 px-4 text-[13px] font-bold transition-transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer",
                overHero
                  ? "border-white/90 bg-white/15 text-white hover:bg-white/25"
                  : "border-[#1C1917] bg-[#FFFBF2] text-[#1C1917]",
              )}
            >
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Order</span>
              {count > 0 ? (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1C1917] px-1.5 font-mono text-[11px] font-bold text-[#F5B841] tabular-nums">
                  {count}
                </span>
              ) : null}
            </button>

            <Link
              href="/book"
              className="hidden sm:inline-flex min-h-[40px] items-center rounded-full border-2 border-[#1C1917] bg-[#F5B841] px-5 text-[13px] font-extrabold uppercase tracking-[0.02em] text-[#1C1917] retro-shadow-sm transition-transform hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
            >
              Book a Table
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu drawer"
              className={cn(
                "inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border-2 lg:hidden cursor-pointer",
                overHero
                  ? "border-white bg-white/15 text-white"
                  : "border-[#1C1917] bg-white text-[#1C1917]",
              )}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <DialogPrimitive.Root open={mobileOpen} onOpenChange={setMobileOpen}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/55 lg:hidden" />
          <DialogPrimitive.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[340px] flex-col border-l-2 border-[#1C1917] bg-[#F7EEDB] lg:hidden">
            <div className="flex h-[68px] items-center justify-between border-b-2 border-[#1C1917]/15 bg-[#FFFBF2] px-4">
              <DialogPrimitive.Title className="font-heading text-[16px] font-black uppercase text-[#1C1917]">
                {config.name}
              </DialogPrimitive.Title>
              <DialogPrimitive.Description className="sr-only">
                Navigate {config.name} demo pages.
              </DialogPrimitive.Description>
              <DialogPrimitive.Close
                aria-label="Close navigation menu"
                className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border-2 border-[#1C1917] bg-white text-[#1C1917] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </DialogPrimitive.Close>
            </div>
            <nav aria-label="Mobile restaurant navigation" className="flex-1 p-4 space-y-1.5">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center rounded-[12px] px-4 text-[16px] font-bold text-[#1C1917] hover:bg-[#EFE4CC]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/order"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center rounded-[12px] px-4 text-[16px] font-bold text-[#1C1917] hover:bg-[#EFE4CC]"
              >
                Direct Order
              </Link>
            </nav>
            <div className="border-t-2 border-[#1C1917]/15 bg-[#FFFBF2] p-4 space-y-2.5">
              <Link
                href="/book"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center rounded-full border-2 border-[#1C1917] bg-[#F5B841] text-[14px] font-extrabold uppercase text-[#1C1917] retro-shadow-sm"
              >
                Book a Table
              </Link>
              <Link
                href="/menu"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center rounded-full border-2 border-[#1C1917] bg-white text-[14px] font-bold text-[#1C1917]"
              >
                Explore Full Menu
              </Link>
            </div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>

      <CartDrawer />
    </>
  );
}
