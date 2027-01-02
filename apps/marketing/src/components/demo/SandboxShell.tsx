"use client";

import * as React from "react";
import Link from "next/link";
import * as m from "motion/react-m";
import { CheckCircle2, Circle, Compass, RotateCcw, X } from "lucide-react";
import { DEMO_MODULES_META, type DemoTabId } from "@/data/demo-seed";
import { DemoStoreProvider, useDemoStore } from "@/components/demo/DemoStoreProvider";
import { MotionIsland } from "@/components/motion/MotionIsland";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SimulationBanner } from "@/components/ui/DeviceFrame";
import { PosBillingSim } from "./modules/PosBillingSim";
import { FloorMapSim } from "./modules/FloorMapSim";
import { QrOrderingSim } from "./modules/QrOrderingSim";
import { KdsBoardSim } from "./modules/KdsBoardSim";
import { WaiterAppSim } from "./modules/WaiterAppSim";
import { AnalyticsSim } from "./modules/AnalyticsSim";
import { CrmLoyaltySim } from "./modules/CrmLoyaltySim";
import { InventorySim } from "./modules/InventorySim";
import { cn } from "@/lib/utils";

function SandboxInner({ fullscreen = false }: { fullscreen?: boolean }) {
  const activeTab = useDemoStore((s) => s.activeTab);
  const setActiveTab = useDemoStore((s) => s.setActiveTab);
  const resetDemo = useDemoStore((s) => s.resetDemo);
  const statusMessage = useDemoStore((s) => s.statusMessage);
  const clearStatusMessage = useDemoStore((s) => s.clearStatusMessage);
  const tourDismissed = useDemoStore((s) => s.tourDismissed);
  const tourSteps = useDemoStore((s) => s.tourSteps);
  const dismissTour = useDemoStore((s) => s.dismissTour);
  const [isDesktop, setIsDesktop] = React.useState(false);

  const guidedSteps = [
    {
      id: "orderNoOnion",
      tab: "qr" as DemoTabId,
      label: '1. Order "No Onion" in QR',
      done: tourSteps.orderNoOnion,
    },
    {
      id: "kdsReady",
      tab: "kds" as DemoTabId,
      label: "2. Tap Ready in Dark KDS",
      done: tourSteps.kdsReady,
    },
    {
      id: "waiterWater",
      tab: "waiter" as DemoTabId,
      label: "3. Resolve Water in Waiter",
      done: tourSteps.waiterWater,
    },
    {
      id: "posSettle",
      tab: "pos" as DemoTabId,
      label: "4. Settle ₹1,260 GST in POS",
      done: tourSteps.posSettle,
    },
  ];
  const completedCount = guidedSteps.filter((s) => s.done).length;

  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const meta =
    DEMO_MODULES_META.find((m) => m.id === activeTab) ?? DEMO_MODULES_META[0];

  const renderModule = () => {
    switch (activeTab) {
      case "pos":
        return <PosBillingSim />;
      case "floor":
        return <FloorMapSim />;
      case "qr":
        return <QrOrderingSim />;
      case "kds":
        return <KdsBoardSim />;
      case "waiter":
        return <WaiterAppSim />;
      case "analytics":
        return <AnalyticsSim />;
      case "crm":
        return <CrmLoyaltySim />;
      case "inventory":
        return <InventorySim />;
      default:
        return <PosBillingSim />;
    }
  };

  return (
    <div className="overflow-hidden rounded-[16px] border border-[#E5E2DC] bg-white shadow-sm">
      <SimulationBanner
        outletLabel="Zaika Spice Kitchen"
        readinessLabel={meta?.readinessLabel}
        readinessVariant={meta?.readinessVariant}
        onReset={resetDemo}
      />

      {/* Optional dismissible Guided 60-Second Table 05 Tour */}
      {!tourDismissed ? (
        <div
          role="region"
          aria-label="Guided 60-second Table 05 tour"
          data-testid="guided-tour-bar"
          className="border-b border-[#E5E2DC] bg-[#FFF3ED] px-3 py-2.5 sm:px-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[12px] font-bold text-[#9A3412]">
              <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>60-Sec Table 05 Tour</span>
              <span className="rounded-full border border-[#C94A16]/30 bg-white px-2 py-0.5 font-mono text-[11px] tabular-nums text-[#9A3412]">
                {completedCount}/4
              </span>
            </div>
            <button
              type="button"
              onClick={dismissTour}
              aria-label="Hide guided tour"
              className="inline-flex min-h-[32px] items-center gap-1 rounded-[6px] px-2 text-[11px] font-semibold text-[#525252] hover:bg-white cursor-pointer"
            >
              <span>Hide</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-4">
            {guidedSteps.map((s) => (
              <button
                key={s.id}
                type="button"
                data-testid={`tour-step-${s.id}`}
                aria-pressed={s.done}
                onClick={() => setActiveTab(s.tab)}
                className={cn(
                  "flex min-h-[40px] items-center gap-2 rounded-[8px] border px-2.5 py-1.5 text-left text-[12px] font-semibold transition-colors cursor-pointer",
                  s.done
                    ? "border-[#15803D]/40 bg-[#DCFCE7] text-[#14532D]"
                    : activeTab === s.tab
                      ? "border-[#C94A16] bg-white text-[#171717]"
                      : "border-[#E5E2DC] bg-white/80 text-[#525252] hover:text-[#171717]",
                )}
              >
                {s.done ? (
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#15803D]" aria-hidden="true" />
                ) : (
                  <Circle className="h-3.5 w-3.5 shrink-0 text-[#A93B0E]" aria-hidden="true" />
                )}
                <span className={cn(s.done && "line-through decoration-[#15803D]/60")}>
                  {s.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {/* Horizontally scrollable snap 8-module tab strip */}
      <div className="border-b border-[#E5E2DC] bg-[#F3F1ED] p-2">
        <div
          role="tablist"
          aria-label="8 Restaurant OS Simulator Modules"
          className="no-scrollbar flex snap-x snap-mandatory gap-1.5 overflow-x-auto"
        >
          {DEMO_MODULES_META.map((mod) => {
            const active = mod.id === activeTab;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                data-testid={`sandbox-tab-${mod.id}`}
                aria-selected={active}
                onClick={() => setActiveTab(mod.id)}
                className={cn(
                  "relative min-h-[44px] shrink-0 snap-start whitespace-nowrap rounded-[8px] px-3.5 text-[13px] font-semibold transition-colors cursor-pointer",
                  active
                    ? mod.id === "kds"
                      ? "text-[#F5F5F7]"
                      : "text-white"
                    : "text-[#525252] hover:bg-white/80 hover:text-[#171717]",
                )}
              >
                {active ? (
                  isDesktop ? (
                    <m.span
                      layoutId="sandbox-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-0 rounded-[8px]",
                        mod.id === "kds" ? "bg-[#0C0D10]" : "bg-[#171717]",
                      )}
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-0 rounded-[8px]",
                        mod.id === "kds" ? "bg-[#0C0D10]" : "bg-[#171717]",
                      )}
                    />
                  )
                ) : null}
                <span className="relative z-10">{mod.tabLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live cross-sync status bar with subtle scale/opacity pop (180ms) */}
      {statusMessage ? (
        <m.div
          key={statusMessage}
          role="status"
          aria-live="polite"
          initial={{ opacity: 0.4, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-between gap-3 border-b border-[#15803D]/25 bg-[#DCFCE7]/60 px-4 py-2 text-[12px] font-medium text-[#14532D] origin-top"
        >
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{statusMessage}</span>
          </span>
          <button
            type="button"
            onClick={clearStatusMessage}
            className="min-h-[32px] px-2 text-[11px] font-bold underline cursor-pointer shrink-0"
          >
            Dismiss
          </button>
        </m.div>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <m.div
          key={activeTab}
          initial={{ opacity: 0.9, scale: 0.99 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className={cn("min-w-0 origin-top", fullscreen ? "lg:col-span-9" : "lg:col-span-8")}
        >
          {renderModule()}
        </m.div>

        <aside
          className={cn(
            "flex flex-col justify-between gap-5 border-t border-[#E5E2DC] bg-[#FAF9F7] p-5 lg:border-l lg:border-t-0",
            fullscreen ? "lg:col-span-3" : "lg:col-span-4",
          )}
        >
          {meta ? (
            <div className="space-y-3">
              <Badge variant={meta.readinessVariant}>{meta.readinessLabel}</Badge>
              <h3 className="font-heading text-[18px] font-bold leading-[24px] text-[#171717]">
                {meta.title}
              </h3>
              <ul className="space-y-2 text-[13px] leading-[19px] text-[#525252]">
                {meta.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C94A16]" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="space-y-2.5 border-t border-[#E5E2DC] pt-4">
            <Button variant="outline" size="md" className="w-full" onClick={resetDemo}>
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Reset Demo</span>
            </Button>
            {!fullscreen ? (
              <Button asChild variant="secondary" size="md" className="w-full">
                <Link href="/demo">Open Fullscreen Sandbox</Link>
              </Button>
            ) : null}
            <Button asChild variant="primary" size="md" className="w-full">
              <Link href="/contact?intent=demo">Walk Through on Your Menu</Link>
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}

export function SandboxShell({
  initialTab = "pos",
  fullscreen = false,
}: {
  initialTab?: DemoTabId;
  fullscreen?: boolean;
}) {
  return (
    <MotionIsland mode="max">
      <DemoStoreProvider initialTab={initialTab}>
        <SandboxInner fullscreen={fullscreen} />
      </DemoStoreProvider>
    </MotionIsland>
  );
}
