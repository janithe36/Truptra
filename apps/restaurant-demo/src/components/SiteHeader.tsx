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
  { label: "Menu", href: "/menu" },
  { label: "Order Online", href: "/order" },
  { label: "Book a Table", href: "/book" },
  { label: "Parties & Events", href: "/parties" },
  { label: "Visit Us", href: "/visit" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const items = useCartStore((s) => s.items);
  const setDrawerOpen = useCartStore((s) => s.setDrawerOpen);
  const count = getCartCount(items);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E8DDD0] bg-[#FFFBF5]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[64px] w-full max-w-[1280px] items-center justify-between gap-3 px-4 md:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#B84214] font-heading text-[18px] font-extrabold text-white"
            >
              Z
            </span>
            <span className="flex flex-col">
              <span className="font-heading text-[17px] font-extrabold leading-none tracking-[-0.02em] text-[#1C1917]">
                {config.name}
              </span>
              <span className="mt-1 hidden sm:inline-block text-[11px] font-semibold leading-none text-[#15803D]">
                {config.dietaryBadge}
              </span>
            </span>
          </Link>

          <nav aria-label="Restaurant navigation" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-[44px] items-center rounded-[8px] px-3 text-[14px] font-semibold transition-colors whitespace-nowrap",
                    active
                      ? "bg-[#FFF0E6] text-[#95340F]"
                      : "text-[#57534E] hover:bg-[#F7F1E8] hover:text-[#1C1917]",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={`Open order bag (${count} items)`}
              className="relative inline-flex h-[44px] items-center gap-1.5 rounded-[10px] border border-[#E8DDD0] bg-white px-3 text-[13px] font-semibold text-[#1C1917] hover:bg-[#F7F1E8] cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 shrink-0 text-[#B84214]" aria-hidden="true" />
              <span className="hidden sm:inline">Bag</span>
              {count > 0 ? (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#B84214] px-1.5 font-mono text-[11px] font-bold text-white tabular-nums">
                  {count}
                </span>
              ) : null}
            </button>

            <Link
              href="/order"
              className="hidden sm:inline-flex min-h-[44px] items-center rounded-[10px] bg-[#B84214] px-4 text-[14px] font-semibold text-white transition-colors hover:bg-[#95340F] whitespace-nowrap"
            >
              Order Direct (0% Markup)
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu drawer"
              className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[10px] border border-[#E8DDD0] bg-white text-[#1C1917] lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <DialogPrimitive.Root open={mobileOpen} onOpenChange={setMobileOpen}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50 lg:hidden" />
          <DialogPrimitive.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[340px] flex-col border-l border-[#E8DDD0] bg-[#FFFBF5] lg:hidden">
            <div className="flex h-[64px] items-center justify-between border-b border-[#E8DDD0] bg-white px-4">
              <DialogPrimitive.Title className="font-heading text-[16px] font-bold text-[#1C1917]">
                {config.name}
              </DialogPrimitive.Title>
              <DialogPrimitive.Description className="sr-only">
                Navigate pages in {config.name} demo restaurant storefront.
              </DialogPrimitive.Description>
              <DialogPrimitive.Close
                aria-label="Close navigation menu"
                className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[8px] border border-[#E8DDD0] bg-[#F7F1E8] text-[#1C1917] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </DialogPrimitive.Close>
            </div>
            <nav aria-label="Mobile restaurant navigation" className="flex-1 p-4 space-y-1">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center rounded-[10px] px-3.5 text-[15px] font-semibold text-[#1C1917] hover:bg-[#F7F1E8]"
              >
                Home
              </Link>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center rounded-[10px] px-3.5 text-[15px] font-semibold text-[#1C1917] hover:bg-[#F7F1E8]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="border-t border-[#E8DDD0] bg-white p-4 space-y-2">
              <Link
                href="/order"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center rounded-[10px] bg-[#B84214] text-[15px] font-semibold text-white"
              >
                Order Direct (0% Markup)
              </Link>
              <Link
                href="/book"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center rounded-[10px] border border-[#E8DDD0] bg-white text-[15px] font-semibold text-[#1C1917]"
              >
                Book a Table
              </Link>
            </div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>

      <CartDrawer />
    </>
  );
}
