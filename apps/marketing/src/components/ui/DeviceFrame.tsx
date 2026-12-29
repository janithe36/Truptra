import { FlaskConical, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge, type BadgeVariant } from "./Badge";

export interface SimulationBannerProps {
  outletLabel?: string;
  readinessLabel?: string;
  readinessVariant?: BadgeVariant;
  onReset?: () => void;
  resetLabel?: string;
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Persistent, non-dismissible simulation disclaimer required on the Hero widget
 * and every module simulator on / and /demo.
 */
export function SimulationBanner({
  outletLabel = 'Zaika Spice Kitchen — Sample Outlet',
  readinessLabel,
  readinessVariant = "mvp-dev",
  onReset,
  resetLabel = "Reset Demo",
  tone = "light",
  className,
}: SimulationBannerProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2 text-[12px]",
        isDark
          ? "border-[#2A2D35] bg-[#142038] text-[#DBEAFE]"
          : "border-[#1D4ED8]/20 bg-[#DBEAFE]/75 text-[#1E3A8A]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-2 min-w-0">
        <FlaskConical className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="font-mono text-[11px] font-semibold tracking-[0.02em] uppercase">
          Interactive Simulation · Sample Data
        </span>
        <span className="hidden sm:inline opacity-80">({outletLabel})</span>
        {readinessLabel ? (
          <Badge variant={readinessVariant} className="text-[11px] py-0.5">
            {readinessLabel}
          </Badge>
        ) : null}
      </div>
      {onReset ? (
        <button
          type="button"
          onClick={onReset}
          className={cn(
            "inline-flex min-h-[32px] items-center gap-1.5 rounded-[6px] border px-2.5 text-[12px] font-semibold transition-colors cursor-pointer",
            isDark
              ? "border-[#60A5FA]/40 bg-[#1F222A] text-[#F5F5F7] hover:bg-[#2A2D35]"
              : "border-[#1D4ED8]/30 bg-white text-[#1E3A8A] hover:bg-[#EFF6FF]",
          )}
        >
          <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{resetLabel}</span>
        </button>
      ) : null}
    </div>
  );
}

export interface DeviceFrameProps {
  children: React.ReactNode;
  readinessLabel?: string;
  readinessVariant?: BadgeVariant;
  onReset?: () => void;
  title?: string;
  className?: string;
}

export function PhoneFrame({
  children,
  readinessLabel,
  readinessVariant,
  onReset,
  className,
}: DeviceFrameProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[375px] overflow-hidden rounded-[24px] border-2 border-[#171717] bg-white shadow-sm",
        className,
      )}
    >
      <SimulationBanner
        readinessLabel={readinessLabel}
        readinessVariant={readinessVariant}
        onReset={onReset}
        className="px-3 py-1.5"
      />
      <div className="w-full">{children}</div>
    </div>
  );
}

export function KdsTabletFrame({
  children,
  title = "Kitchen Display · Station Mode",
  readinessLabel,
  readinessVariant = "dark-info",
  onReset,
  className,
}: DeviceFrameProps) {
  return (
    <div
      data-theme="kds-dark"
      className={cn(
        "w-full overflow-hidden rounded-[16px] border border-[#2A2D35] bg-[#0C0D10] text-[#F5F5F7]",
        className,
      )}
    >
      <SimulationBanner
        tone="dark"
        readinessLabel={readinessLabel}
        readinessVariant={readinessVariant}
        onReset={onReset}
      />
      <div className="flex items-center justify-between border-b border-[#2A2D35] bg-[#16181D] px-4 py-2 text-[12px]">
        <span className="font-mono font-medium text-[#A1A6B3]">{title}</span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#86EFAC]">
          <span
            className="animate-live-pulse h-2 w-2 rounded-full bg-[#22C55E]"
            aria-hidden="true"
          />
          SIMULATED SYNC
        </span>
      </div>
      <div className="w-full">{children}</div>
    </div>
  );
}

export function DesktopPosFrame({
  children,
  title = "Counter POS · Sample Workspace",
  readinessLabel,
  readinessVariant,
  onReset,
  className,
}: DeviceFrameProps) {
  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-[16px] border border-[#E5E2DC] bg-white",
        className,
      )}
    >
      <SimulationBanner
        readinessLabel={readinessLabel}
        readinessVariant={readinessVariant}
        onReset={onReset}
      />
      <div className="flex items-center justify-between border-b border-[#E5E2DC] bg-[#F3F1ED] px-4 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#C7C2B8]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#C7C2B8]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#C7C2B8]" />
        </div>
        <span className="font-mono text-[12px] font-medium text-[#525252] truncate">
          {title}
        </span>
        <span className="w-8 shrink-0" aria-hidden="true" />
      </div>
      <div className="w-full">{children}</div>
    </div>
  );
}
