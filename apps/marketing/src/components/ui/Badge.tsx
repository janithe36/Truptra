import { cva, type VariantProps } from "class-variance-authority";
import {
  CheckCircle2,
  Clock,
  Compass,
  FlaskConical,
  Hammer,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] font-semibold leading-none whitespace-nowrap",
  {
    variants: {
      variant: {
        available:
          "border-[#15803D]/25 bg-[#DCFCE7] text-[#14532D]",
        "mvp-dev":
          "border-[#1D4ED8]/25 bg-[#DBEAFE] text-[#1E3A8A]",
        planned:
          "border-[#B45309]/25 bg-[#FEF3C7] text-[#78350F]",
        roadmap:
          "border-[#C7C2B8] bg-[#F3F1ED] text-[#3F3F46]",
        simulation:
          "border-[#1D4ED8]/30 bg-[#DBEAFE] text-[#1E3A8A] font-mono text-[11px] tracking-[0.02em] uppercase",
        danger:
          "border-[#B91C1C]/25 bg-[#FEE2E2] text-[#7F1D1D]",
        veg:
          "border-[#15803D]/30 bg-[#DCFCE7] text-[#14532D]",
        "non-veg":
          "border-[#B91C1C]/30 bg-[#FEE2E2] text-[#7F1D1D]",
        jain:
          "border-[#15803D]/30 bg-[#DCFCE7] text-[#14532D]",
        "dark-info":
          "border-[#60A5FA]/35 bg-[#142038] text-[#93C5FD] font-mono text-[11px]",
        "dark-success":
          "border-[#22C55E]/35 bg-[#142E1E] text-[#86EFAC] font-mono text-[11px]",
        "dark-warning":
          "border-[#F59E0B]/35 bg-[#2E220D] text-[#FCD34D] font-mono text-[11px]",
        "dark-danger":
          "border-[#EF4444]/35 bg-[#311517] text-[#FCA5A5] font-mono text-[11px]",
        neutral:
          "border-[#E5E2DC] bg-white text-[#525252]",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  },
);

export type BadgeVariant = NonNullable<VariantProps<typeof badgeVariants>["variant"]>;

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  hideIcon?: boolean;
}

function renderDefaultIcon(variant: BadgeVariant | null | undefined) {
  switch (variant) {
    case "available":
    case "dark-success":
      return <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "mvp-dev":
    case "dark-info":
      return <Hammer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "planned":
    case "dark-warning":
      return <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "roadmap":
      return <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "simulation":
      return <FlaskConical className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "jain":
      return <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "veg":
      return (
        <span
          className="h-2 w-2 rounded-full bg-[#15803D] shrink-0"
          aria-hidden="true"
        />
      );
    case "non-veg":
    case "danger":
    case "dark-danger":
      return (
        <span
          className="h-2 w-2 rounded-full bg-current shrink-0"
          aria-hidden="true"
        />
      );
    default:
      return (
        <span
          className="h-1.5 w-1.5 rounded-full bg-current opacity-70 shrink-0"
          aria-hidden="true"
        />
      );
  }
}

/** Always pairs a visible icon/indicator with explicit text label (never color alone). */
export function Badge({
  className,
  variant = "neutral",
  hideIcon = false,
  children,
  ...props
}: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {hideIcon ? null : renderDefaultIcon(variant)}
      <span>{children}</span>
    </span>
  );
}
