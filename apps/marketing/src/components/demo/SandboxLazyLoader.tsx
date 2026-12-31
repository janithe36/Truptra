"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import type { DemoTabId } from "@/data/demo-seed";

const DynamicSandboxShell = dynamic(
  () => import("./SandboxShell").then((mod) => mod.SandboxShell),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[540px] w-full flex-col items-center justify-center gap-2 rounded-[16px] border border-[#E5E2DC] bg-white p-8 text-center">
        <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.04em] text-[#1E3A8A]">
          Interactive Simulation · Sample Data
        </p>
        <p className="text-[14px] text-[#525252]">Loading 8-module restaurant sandbox…</p>
      </div>
    ),
  },
);

/**
 * Viewport-deferred client-only loader so Homepage (/) never downloads the 8-module Zustand +
 * motion sandbox (~87 kB) until the user scrolls near #sec-simulator or visits /demo fullscreen.
 */
export function SandboxLazyLoader({
  initialTab = "pos",
  fullscreen = false,
}: {
  initialTab?: DemoTabId;
  fullscreen?: boolean;
}) {
  const hostRef = React.useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = React.useState(fullscreen);

  React.useEffect(() => {
    if (shouldLoad) return;

    const triggerNow = () => setShouldLoad(true);
    if (window.location.hash === "#sec-simulator") {
      triggerNow();
      return;
    }

    const node = hostRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      triggerNow();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          triggerNow();
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );

    observer.observe(node);
    window.addEventListener("hashchange", triggerNow);
    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", triggerNow);
    };
  }, [shouldLoad]);

  return (
    <div ref={hostRef} className="min-h-[540px] w-full">
      {shouldLoad ? (
        <DynamicSandboxShell initialTab={initialTab} fullscreen={fullscreen} />
      ) : (
        <div className="flex min-h-[540px] w-full flex-col items-center justify-center gap-3 rounded-[16px] border border-[#E5E2DC] bg-white p-8 text-center">
          <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.04em] text-[#1E3A8A]">
            Interactive Simulation · Sample Data (Zaika Spice Kitchen)
          </p>
          <p className="max-w-[44ch] text-[14px] text-[#525252]">
            All 8 cross-synchronized modules load on scroll so the homepage stays fast on Indian 4G.
          </p>
          <button
            type="button"
            onClick={() => setShouldLoad(true)}
            className="min-h-[44px] rounded-full border-2 border-[#171717] bg-[#F5B841] px-5 text-[13px] font-bold text-[#171717] cursor-pointer"
          >
            Load 8-Module Sandbox Now
          </button>
        </div>
      )}
    </div>
  );
}
