import Link from "next/link";
import { siteConfig } from "@/config/site";
import { AlertBanner } from "@/components/ui/AlertBanner";

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
}

export interface LegalPolicyLayoutProps {
  title: string;
  summary: string;
  lastUpdatedLabel: string;
  sections: readonly LegalSection[];
}

export function LegalPolicyLayout({
  title,
  summary,
  lastUpdatedLabel,
  sections,
}: LegalPolicyLayoutProps) {
  return (
    <div className="mx-auto w-full max-w-[920px] px-4 py-12 md:px-6 lg:px-8 lg:py-16">
      <div className="space-y-4">
        <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.04em] text-[#A93B0E]">
          Legal &amp; DPDP Transparency · {lastUpdatedLabel}
        </p>
        <h1 className="font-heading text-[28px] font-bold leading-[34px] tracking-[-0.02em] text-[#171717] sm:text-[36px] sm:leading-[44px]">
          {title}
        </h1>
        <p className="max-w-[68ch] text-[16px] leading-[25px] text-[#525252]">
          {summary}
        </p>
      </div>

      <AlertBanner
        tone="warning"
        className="mt-8"
        title="Draft Policy Notice — Pre-Counsel Review"
        description={
          <>
            To be finalized and approved by qualified Indian legal counsel prior to paid
            commercial onboarding. Placeholder legal identifiers ({siteConfig.placeholders.legalEntityName}
            , {siteConfig.placeholders.grievanceOfficerEmail}) remain centralized in{" "}
            <code className="font-mono text-[12px]">src/config/site.ts</code>.
          </>
        }
      />

      <nav
        aria-label="Policy sections"
        className="mt-8 rounded-[12px] border border-[#E5E2DC] bg-white p-5"
      >
        <p className="font-heading text-[13px] font-bold uppercase tracking-[0.04em] text-[#171717]">
          On This Page
        </p>
        <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="text-[14px] text-[#525252] underline-offset-4 hover:text-[#A93B0E] hover:underline"
              >
                {section.heading}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-10 space-y-10">
        {sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-24 space-y-3">
            <h2 className="font-heading text-[20px] font-semibold leading-[26px] tracking-[-0.015em] text-[#171717]">
              {section.heading}
            </h2>
            {section.paragraphs.map((p) => (
              <p key={p} className="max-w-[70ch] text-[15px] leading-[24px] text-[#525252]">
                {p}
              </p>
            ))}
            {section.bullets ? (
              <ul className="list-disc space-y-1.5 pl-5 text-[15px] leading-[24px] text-[#525252]">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-[#E5E2DC] pt-6 text-[14px] text-[#525252]">
        <Link href="/privacy" className="hover:text-[#A93B0E] underline-offset-4 hover:underline">
          Privacy Policy
        </Link>
        <Link href="/terms" className="hover:text-[#A93B0E] underline-offset-4 hover:underline">
          Terms of Service
        </Link>
        <Link href="/cookies" className="hover:text-[#A93B0E] underline-offset-4 hover:underline">
          Cookie Policy
        </Link>
        <Link href="/contact" className="hover:text-[#A93B0E] underline-offset-4 hover:underline">
          Contact Us
        </Link>
      </div>
    </div>
  );
}
