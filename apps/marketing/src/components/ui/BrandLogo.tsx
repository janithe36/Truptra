import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export interface BrandLogoProps {
  tone?: "light" | "dark";
  showTag?: boolean;
  compact?: boolean;
  className?: string;
}

/**
 * Brand-agnostic geometric placeholder mark + wordmark sourced from siteConfig.brandName.
 * Displays Truptra cleanly WITHOUT a ® symbol until formal trademark registration is completed.
 */
export function BrandLogo({
  tone = "light",
  showTag = false,
  compact = false,
  className,
}: BrandLogoProps) {
  const isDark = tone === "dark";

  return (
    <span className={cn("inline-flex items-center gap-2 select-none", className)}>
      <svg
        width={compact ? 26 : 30}
        height={compact ? 26 : 30}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="8"
          fill={isDark ? "#E8632B" : "#C94A16"}
        />
        {/* Abstract dining table + synchronized tray lines (brand-agnostic geometry) */}
        <path
          d="M8.5 11.5H23.5M16 11.5V22.5M11.5 22.5H20.5"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="11" cy="17" r="1.75" fill="#FFF3ED" />
        <circle cx="21" cy="17" r="1.75" fill="#FFF3ED" />
      </svg>
      <span
        className={cn(
          "font-heading font-bold tracking-[-0.03em] leading-none",
          compact ? "text-[18px]" : "text-[20px]",
          isDark ? "text-[#F5F5F7]" : "text-[#171717]",
        )}
      >
        {siteConfig.brandName}
      </span>
      {showTag ? (
        <>
          <span className="sr-only"> — </span>
          <span
            className={cn(
              "hidden sm:inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[11px] font-medium tracking-[0.02em] leading-none",
              isDark
                ? "border-[#2A2D35] bg-[#1F222A] text-[#A1A6B3]"
                : "border-[#E5E2DC] bg-[#F3F1ED] text-[#525252]",
            )}
          >
            {siteConfig.statusLabel}
          </span>
        </>
      ) : null}
    </span>
  );
}
