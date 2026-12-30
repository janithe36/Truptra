import { cn } from "@/lib/utils";

export function VegMarker({
  isJain = false,
  label,
  className,
}: {
  isJain?: boolean;
  label?: string;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span
        role="img"
        aria-label="100% Vegetarian"
        className="inline-flex shrink-0 items-center justify-center"
      >
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <rect x="1" y="1" width="14" height="14" rx="2" stroke="#15803D" strokeWidth="1.5" fill="#FFFFFF" />
          <circle cx="8" cy="8" r="3.6" fill="#15803D" />
        </svg>
      </span>
      {label ? (
        <span className="text-[12px] font-semibold text-[#14532D]">{label}</span>
      ) : null}
      {isJain ? (
        <span className="rounded-full border border-[#15803D]/30 bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-semibold leading-none text-[#14532D]">
          Jain
        </span>
      ) : null}
    </span>
  );
}
