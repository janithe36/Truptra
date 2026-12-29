import { cn } from "@/lib/utils";

export type DietaryType = "VEG" | "NON_VEG" | "EGG";

export interface DietaryMarkerProps {
  type: DietaryType;
  isJain?: boolean;
  showLabel?: boolean;
  size?: "sm" | "md";
  className?: string;
}

const META: Record<
  DietaryType,
  { label: string; color: string; shape: "circle" | "triangle" }
> = {
  VEG: { label: "Vegetarian", color: "#15803D", shape: "circle" },
  NON_VEG: { label: "Non-vegetarian", color: "#B91C1C", shape: "triangle" },
  EGG: { label: "Contains egg", color: "#B45309", shape: "circle" },
};

/**
 * Inline FSSAI-aligned dietary marker squares (VEG, NON_VEG, EGG) with optional Jain pill.
 * Uses accessible aria-label while marking decorative SVG geometry aria-hidden.
 */
export function DietaryMarker({
  type,
  isJain = false,
  showLabel = false,
  size = "md",
  className,
}: DietaryMarkerProps) {
  const info = META[type];
  const dim = size === "sm" ? 14 : 16;

  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span
        role="img"
        aria-label={info.label}
        title={info.label}
        className="inline-flex shrink-0 items-center justify-center"
      >
        <svg
          width={dim}
          height={dim}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="1"
            y="1"
            width="14"
            height="14"
            rx="2"
            stroke={info.color}
            strokeWidth="1.5"
            fill="#FFFFFF"
          />
          {info.shape === "circle" ? (
            <circle cx="8" cy="8" r="3.6" fill={info.color} />
          ) : (
            <path d="M8 4.2L12.1 11.4H3.9L8 4.2Z" fill={info.color} />
          )}
        </svg>
      </span>
      {showLabel ? (
        <span className="text-[12px] font-medium text-[#525252]">{info.label}</span>
      ) : null}
      {isJain ? (
        <span className="inline-flex items-center rounded-full border border-[#15803D]/30 bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-semibold leading-none text-[#14532D]">
          Jain
        </span>
      ) : null}
    </span>
  );
}
