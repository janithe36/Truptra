"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Play } from "lucide-react";

/**
 * Unobtrusive mobile-only (<768px) sticky bottom action bar.
 * - Hidden on /contact and /demo so forms and the 8-module sandbox get full height.
 * - Automatically hides whenever a modal/drawer ([role="dialog"]) is open.
 * - Uses fixed positioning + safe-area inset padding (zero CLS).
 */
export function MobileStickyBar() {
  const pathname = usePathname();
  const [dialogOpen, setDialogOpen] = React.useState(false);

  const hiddenRoute =
    pathname.startsWith("/contact") || pathname.startsWith("/demo");

  React.useEffect(() => {
    if (hiddenRoute) return;

    const checkDialog = () => {
      setDialogOpen(document.querySelector('[role="dialog"]') !== null);
    };

    checkDialog();
    const observer = new MutationObserver(checkDialog);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-state", "role"],
    });

    return () => observer.disconnect();
  }, [hiddenRoute]);

  if (hiddenRoute || dialogOpen) return null;

  return (
    <div
      role="region"
      aria-label="Quick actions"
      data-testid="mobile-sticky-bar"
      className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-[#171717] bg-[#FFFBF2]/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-[480px] grid-cols-2 gap-2.5">
        <Link
          href="/demo"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border-2 border-[#171717] bg-white px-3 text-[12px] font-extrabold text-[#171717]"
        >
          <Play className="h-3.5 w-3.5 shrink-0 fill-current" aria-hidden="true" />
          <span>Try Live Demo</span>
        </Link>
        <Link
          href="/contact?intent=demo"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border-2 border-[#171717] bg-[#F5B841] px-3 text-[12px] font-extrabold text-[#171717]"
        >
          <CalendarCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Book Walkthrough</span>
        </Link>
      </div>
    </div>
  );
}
