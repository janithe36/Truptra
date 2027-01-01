"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { MessageCircle, X } from "lucide-react";
import { MOBILE_NAV_ITEMS } from "@/config/navigation";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";

export interface MobileNavDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileNavDrawer({ open, onOpenChange }: MobileNavDrawerProps) {
  const pathname = usePathname();
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="truptra-overlay-enter fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] lg:hidden" />
        <DialogPrimitive.Content
          className="truptra-drawer-right fixed inset-y-0 right-0 z-50 flex w-full max-w-[360px] flex-col border-l border-[#E5E2DC] bg-[#FAF9F7] shadow-xl focus:outline-none lg:hidden"
        >
          <div className="flex h-[60px] items-center justify-between border-b border-[#E5E2DC] bg-white px-4">
            <DialogPrimitive.Title className="sr-only">
              {siteConfig.brandName} mobile navigation
            </DialogPrimitive.Title>
            <DialogPrimitive.Description className="sr-only">
              Navigate across {siteConfig.brandName} pages or contact the team.
            </DialogPrimitive.Description>
            <Link
              href="/"
              onClick={() => onOpenChange(false)}
              className="rounded-[6px]"
            >
              <BrandLogo compact />
              <span className="sr-only"> home</span>
            </Link>
            <DialogPrimitive.Close
              aria-label="Close navigation menu"
              className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[8px] border border-[#E5E2DC] bg-[#F3F1ED] text-[#171717] hover:bg-[#E5E2DC] cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </DialogPrimitive.Close>
          </div>

          <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-4 py-4">
            <ul className="flex flex-col gap-1">
              {MOBILE_NAV_ITEMS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => onOpenChange(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-[48px] items-center rounded-[8px] px-3.5 text-[15px] font-semibold transition-colors",
                        active
                          ? "bg-[#FFF3ED] text-[#A93B0E]"
                          : "text-[#171717] hover:bg-[#F3F1ED]",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <p className="mt-6 rounded-[10px] border border-[#E5E2DC] bg-white px-3.5 py-2.5 text-[12px] leading-[18px] text-[#525252]">
              <strong className="font-semibold text-[#171717]">Early Access:</strong>{" "}
              Core dine-in MVP is in pilot development. Interactive demos use sample data.
            </p>
          </nav>

          <div className="border-t border-[#E5E2DC] bg-white p-4 space-y-2.5">
            {whatsappUrl ? (
              <Button asChild variant="whatsapp" size="md" className="w-full">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </Button>
            ) : (
              <Button asChild variant="outline" size="md" className="w-full">
                <Link href="/contact?channel=whatsapp" onClick={() => onOpenChange(false)}>
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp (Setup Pending)</span>
                </Link>
              </Button>
            )}
            <Button asChild variant="primary" size="md" className="w-full">
              <Link href="/contact?intent=demo" onClick={() => onOpenChange(false)}>
                Book 15-Min Walkthrough
              </Link>
            </Button>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
