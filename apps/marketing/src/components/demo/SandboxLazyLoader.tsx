"use client";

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
 * Client-only lazy loader so Homepage (/) keeps the 8-module Zustand sandbox out of the
 * initial server-rendered JS payload (File 12 bundle budget discipline).
 */
export function SandboxLazyLoader({
  initialTab = "pos",
  fullscreen = false,
}: {
  initialTab?: DemoTabId;
  fullscreen?: boolean;
}) {
  return <DynamicSandboxShell initialTab={initialTab} fullscreen={fullscreen} />;
}
