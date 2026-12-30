import { ArrowRight, FlaskConical } from "lucide-react";
import config from "@/config/restaurant-config.json";

/**
 * Mandatory pinned top ribbon per OPTIONAL_RESTAURANT_DEMO_WEBSITE_SPEC.md
 * clearly separating this Category B fictional demo storefront from real restaurants
 * and linking back to the Truptra Category A B2B SaaS website.
 */
export function DemoRibbon() {
  return (
    <div
      role="region"
      aria-label="Demo website disclaimer"
      className="w-full bg-[#1C1917] text-[#FFFBF5] px-3 py-2 text-[12px] leading-[17px]"
    >
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center sm:justify-between">
        <p className="inline-flex flex-wrap items-center justify-center gap-1.5 font-medium">
          <FlaskConical className="h-3.5 w-3.5 shrink-0 text-[#FBBF24]" aria-hidden="true" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#FDE68A]">
            Sample Restaurant Demo Website
          </span>
          <span className="text-[#D6D3D1]">
            · Powered by {config.poweredBy.label} · Fictional sample menu; no real food orders are placed here.
          </span>
        </p>
        <a
          href={config.poweredBy.saasUrl}
          className="inline-flex items-center gap-1 font-semibold text-[#FDBA74] underline-offset-4 hover:underline whitespace-nowrap"
        >
          <span>Back to {config.poweredBy.label} SaaS Site</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
