import { AlertCircle, CheckCircle2, Info, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

export type AlertTone = "success" | "error" | "info" | "warning";

export interface AlertBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  tone: AlertTone;
  title: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
}

const TONE_MAP: Record<
  AlertTone,
  {
    wrapper: string;
    icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
    role: "status" | "alert";
    live: "polite" | "assertive";
  }
> = {
  success: {
    wrapper: "border-[#15803D]/30 bg-[#DCFCE7] text-[#14532D]",
    icon: CheckCircle2,
    role: "status",
    live: "polite",
  },
  info: {
    wrapper: "border-[#1D4ED8]/30 bg-[#DBEAFE] text-[#1E3A8A]",
    icon: Info,
    role: "status",
    live: "polite",
  },
  warning: {
    wrapper: "border-[#B45309]/30 bg-[#FEF3C7] text-[#78350F]",
    icon: AlertTriangle,
    role: "status",
    live: "polite",
  },
  error: {
    wrapper: "border-[#B91C1C]/35 bg-[#FEE2E2] text-[#7F1D1D]",
    icon: AlertCircle,
    role: "alert",
    live: "assertive",
  },
};

export function AlertBanner({
  tone,
  title,
  description,
  action,
  className,
  ...props
}: AlertBannerProps) {
  const cfg = TONE_MAP[tone];
  const Icon = cfg.icon;

  return (
    <div
      role={cfg.role}
      aria-live={cfg.live}
      className={cn(
        "flex flex-col gap-3 rounded-[12px] border p-4 sm:flex-row sm:items-start sm:justify-between",
        cfg.wrapper,
        className,
      )}
      {...props}
    >
      <div className="flex items-start gap-3">
        <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden={true} />
        <div className="space-y-1">
          <p className="text-[14px] font-semibold leading-[20px]">{title}</p>
          {description ? (
            <div className="text-[13px] leading-[19px] opacity-95">{description}</div>
          ) : null}
        </div>
      </div>
      {action ? <div className="flex flex-wrap items-center gap-2 shrink-0">{action}</div> : null}
    </div>
  );
}
