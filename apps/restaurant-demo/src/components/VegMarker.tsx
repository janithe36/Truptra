import type { DietaryType } from "@/config/restaurant-config";
import { cn } from "@/lib/utils";

const DIETARY_META: Record<
  DietaryType,
  { stroke: string; fill: string; aria: string; shape: "circle" | "triangle" }
> = {
  VEG: { stroke: "#15803D", fill: "#15803D", aria: "Vegetarian", shape: "circle" },
  EGG: { stroke: "#B45309", fill: "#D97706", aria: "Contains Egg", shape: "circle" },
  NON_VEG: { stroke: "#7F1D1D", fill: "#991B1B", aria: "Non-Vegetarian", shape: "triangle" },
};

/**
 * FSSAI-aligned inline dietary SVG marker supporting VEG, NON_VEG, EGG, plus optional Jain pill.
 */
export function VegMarker({
  dietary = "VEG",
  isJain = false,
  label,
  className,
}: {
  dietary?: DietaryType;
  isJain?: boolean;
  label?: string;
  className?: string;
}) {
  const meta = DIETARY_META[dietary];

  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span
        role="img"
        aria-label={meta.aria}
        className="inline-flex shrink-0 items-center justify-center"
      >
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <rect
            x="1"
            y="1"
            width="14"
            height="14"
            rx="2"
            stroke={meta.stroke}
            strokeWidth="1.5"
            fill="#FFFFFF"
          />
          {meta.shape === "triangle" ? (
            <polygon points="8,4 12,11.5 4,11.5" fill={meta.fill} />
          ) : (
            <circle cx="8" cy="8" r="3.6" fill={meta.fill} />
          )}
        </svg>
      </span>
      {label ? (
        <span
          className={cn(
            "text-[12px] font-semibold",
            dietary === "VEG"
              ? "text-[#14532D]"
              : dietary === "EGG"
                ? "text-[#92400E]"
                : "text-[#7F1D1D]",
          )}
        >
          {label}
        </span>
      ) : null}
      {isJain ? (
        <span className="rounded-full border border-[#15803D]/30 bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-semibold leading-none text-[#14532D]">
          Jain
        </span>
      ) : null}
    </span>
  );
}
