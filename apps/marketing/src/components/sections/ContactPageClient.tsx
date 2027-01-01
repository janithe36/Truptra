"use client";

import * as React from "react";
import { Calendar, Clock, Mail, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, isConfiguredValue, siteConfig } from "@/config/site";
import type { LeadIntent } from "@/lib/schemas";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Button } from "@/components/ui/Button";
import { LeadCaptureForm } from "@/components/forms/LeadCaptureForm";
import { cn } from "@/lib/utils";

type ContactTabId = "demo" | "pilot" | "general";

const INTENT_TABS: readonly {
  id: ContactTabId;
  intent: LeadIntent;
  label: string;
  subtitle: string;
}[] = [
  {
    id: "demo",
    intent: "DEMO",
    label: "15-Min Walkthrough",
    subtitle: "Walk through Truptra's dine-in workflow using your own sample menu.",
  },
  {
    id: "pilot",
    intent: "PILOT_APPLICATION",
    label: "Founding Pilot",
    subtitle:
      "Apply to join our early-access Founding Pilot Cohort and help shape Phase 1.",
  },
  {
    id: "general",
    intent: "INQUIRY",
    label: "General Inquiry",
    subtitle: "Questions on pricing, hardware compatibility, or DPDP ownership.",
  },
];

function getSafeCalEmbedUrl(): string | null {
  const raw = siteConfig.env.calEmbedUrl;
  if (!isConfiguredValue(raw)) return null;
  if (raw.startsWith("https://app.cal.com/") || raw.startsWith("https://cal.com/")) {
    return raw;
  }
  return null;
}

export function ContactPageClient() {
  const [tabId, setTabId] = React.useState<ContactTabId>("demo");
  const [whatsappNotice, setWhatsappNotice] = React.useState(false);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramIntent = params.get("intent");
    if (paramIntent === "pilot" || paramIntent === "general" || paramIntent === "demo") {
      setTabId(paramIntent);
    }
    if (params.get("channel") === "whatsapp") {
      setWhatsappNotice(true);
    }
  }, []);

  const whatsappUrl = buildWhatsAppUrl();
  const hasRealContactEmail = isConfiguredValue(siteConfig.placeholders.contactEmail);
  const hasRealSupportEmail = isConfiguredValue(siteConfig.placeholders.supportEmail);
  const calUrl = getSafeCalEmbedUrl();
  const currentTab = INTENT_TABS.find((t) => t.id === tabId) ?? INTENT_TABS[0]!;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left: Real Connected Intent-Switched Form */}
      <div className="rounded-[16px] border border-[#E5E2DC] bg-white p-6 sm:p-8 lg:col-span-7 space-y-6">
        <div
          role="tablist"
          aria-label="Choose inquiry type"
          className="grid grid-cols-1 gap-2 sm:grid-cols-3"
        >
          {INTENT_TABS.map((tab) => {
            const active = tab.id === tabId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTabId(tab.id)}
                className={cn(
                  "min-h-[44px] rounded-[8px] border px-3 text-[13px] font-semibold transition-colors cursor-pointer",
                  active
                    ? "border-[#171717] bg-[#171717] text-white"
                    : "border-[#E5E2DC] bg-[#FAF9F7] text-[#525252] hover:text-[#171717]",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="space-y-1">
          <h2 className="font-heading text-[20px] font-bold text-[#171717]">
            {currentTab.label}
          </h2>
          <p className="text-[14px] text-[#525252]">{currentTab.subtitle}</p>
        </div>

        <LeadCaptureForm
          key={currentTab.intent}
          intent={currentTab.intent}
          idPrefix={`contact-${currentTab.id}`}
        />
      </div>

      {/* Right: Direct Contact Panel (zero raw placeholder tokens, zero broken links) */}
      <aside className="space-y-5 lg:col-span-5">
        {whatsappNotice && !whatsappUrl ? (
          <AlertBanner
            tone="warning"
            title="WhatsApp Business Line Setup Pending"
            description="Our dedicated WhatsApp business number is being finalized. Please submit the walkthrough form on the left and we will reply within one business day."
          />
        ) : null}

        <div className="rounded-[16px] border border-[#E5E2DC] bg-white p-6 space-y-5">
          <h2 className="font-heading text-[20px] font-bold text-[#171717]">
            Direct Contact Channels
          </h2>

          <div className="space-y-4 text-[14px]">
            <div className="flex items-start gap-3">
              <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]" aria-hidden="true" />
              <div className="space-y-1.5">
                <p className="font-semibold text-[#171717]">WhatsApp Click-to-Chat</p>
                {whatsappUrl ? (
                  <Button asChild variant="whatsapp" size="md">
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      <span>Chat on WhatsApp</span>
                    </a>
                  </Button>
                ) : (
                  <p className="text-[13px] leading-[19px] text-[#525252]">
                    Our business WhatsApp link activates here once the official number is finalized. Meanwhile, please use the form to reach the builders directly.
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-[#E5E2DC] pt-4">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#A93B0E]" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold text-[#171717]">Founder &amp; Support Email</p>
                {hasRealContactEmail || hasRealSupportEmail ? (
                  <div className="flex flex-col gap-1">
                    {hasRealContactEmail ? (
                      <a
                        href={`mailto:${siteConfig.placeholders.contactEmail}`}
                        className="font-mono text-[13px] text-[#A93B0E] underline-offset-4 hover:underline"
                      >
                        {siteConfig.placeholders.contactEmail}
                      </a>
                    ) : null}
                    {hasRealSupportEmail ? (
                      <a
                        href={`mailto:${siteConfig.placeholders.supportEmail}`}
                        className="font-mono text-[13px] text-[#525252] underline-offset-4 hover:underline"
                      >
                        {siteConfig.placeholders.supportEmail}
                      </a>
                    ) : null}
                  </div>
                ) : (
                  <p className="text-[13px] leading-[19px] text-[#525252]">
                    Domain email addresses are being finalized alongside launch clearance. Please submit your inquiry via the form for a direct builder reply.
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-[#E5E2DC] pt-4">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold text-[#171717]">Response SLA</p>
                <p className="text-[#525252]">Within 1 business day (IST), directly from the builders.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Env-gated Cal.com embed (omitted cleanly if NEXT_PUBLIC_CAL_EMBED_URL is unset) */}
        {calUrl ? (
          <div className="overflow-hidden rounded-[16px] border border-[#E5E2DC] bg-white">
            <div className="flex items-center gap-2 border-b border-[#E5E2DC] bg-[#FAF9F7] px-5 py-3">
              <Calendar className="h-4 w-4 text-[#A93B0E]" aria-hidden="true" />
              <h3 className="font-heading text-[15px] font-bold text-[#171717]">
                Pick a 15-Min Slot (IST)
              </h3>
            </div>
            <iframe
              src={calUrl}
              title="Book a 15-minute Truptra walkthrough slot"
              className="h-[460px] w-full border-0"
              loading="lazy"
            />
          </div>
        ) : null}

        <div className="rounded-[16px] border border-[#E5E2DC] bg-[#F3F1ED] p-6 space-y-3">
          <h3 className="font-heading text-[16px] font-bold text-[#171717]">
            What Happens Next
          </h3>
          <ol className="space-y-2.5 text-[14px] leading-[20px] text-[#525252]">
            <li className="flex gap-2.5">
              <span className="font-mono text-[12px] font-bold text-[#A93B0E]">01</span>
              <span>Share your restaurant format, table count, and current billing setup.</span>
            </li>
            <li className="flex gap-2.5">
              <span className="font-mono text-[12px] font-bold text-[#A93B0E]">02</span>
              <span>We reply within 1 business day to confirm whether Truptra fits your workflow today.</span>
            </li>
            <li className="flex gap-2.5">
              <span className="font-mono text-[12px] font-bold text-[#A93B0E]">03</span>
              <span>Join a focused 15-minute walkthrough—no sales pressure and zero lock-in.</span>
            </li>
          </ol>
        </div>
      </aside>
    </div>
  );
}
