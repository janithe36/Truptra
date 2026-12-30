"use client";

import * as React from "react";
import { Mail, MessageCircle, Clock, ShieldCheck } from "lucide-react";
import { buildWhatsAppUrl, isConfiguredValue, siteConfig } from "@/config/site";
import {
  AlertBanner,
  Button,
  ConsentCheckbox,
  FormField,
  IndiaPhoneInput,
  Input,
  Select,
  Textarea,
} from "@/components/ui";
import { cn } from "@/lib/utils";

type ContactIntent = "demo" | "pilot" | "general";

const INTENT_TABS: readonly { id: ContactIntent; label: string; subtitle: string }[] = [
  {
    id: "demo",
    label: "15-Min Walkthrough",
    subtitle: "Walk through Truptra's dine-in workflow using your own sample menu.",
  },
  {
    id: "pilot",
    label: "Founding Pilot",
    subtitle: `Apply for one of ${siteConfig.placeholders.pilotCohortLimit} pilot spots in ${siteConfig.placeholders.pilotCity}.`,
  },
  {
    id: "general",
    label: "General Inquiry",
    subtitle: "Questions on pricing, hardware compatibility, or DPDP ownership.",
  },
];

/**
 * Phase 2 Contact Page shell.
 * HONESTY RULE: Zero fake setTimeout success states and zero dead handlers.
 * Real POST /api/leads (Zod + Turnstile + Upstash + Resend + Webhook) connects in Phase 4.
 */
export function ContactPageClient() {
  const [intent, setIntent] = React.useState<ContactIntent>("demo");
  const [whatsappChannelNotice, setWhatsappChannelNotice] = React.useState(false);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramIntent = params.get("intent");
    if (paramIntent === "pilot" || paramIntent === "general" || paramIntent === "demo") {
      setIntent(paramIntent);
    }
    if (params.get("channel") === "whatsapp") {
      setWhatsappChannelNotice(true);
    }
  }, []);

  const whatsappUrl = buildWhatsAppUrl();
  const hasRealEmail = isConfiguredValue(siteConfig.placeholders.contactEmail);
  const currentTab = INTENT_TABS.find((t) => t.id === intent) ?? INTENT_TABS[0];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left: Intent-switched Form Shell */}
      <div className="rounded-[16px] border border-[#E5E2DC] bg-white p-6 sm:p-8 lg:col-span-7 space-y-6">
        <div
          role="tablist"
          aria-label="Choose inquiry type"
          className="grid grid-cols-1 gap-2 sm:grid-cols-3"
        >
          {INTENT_TABS.map((tab) => {
            const active = tab.id === intent;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setIntent(tab.id)}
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

        <AlertBanner
          tone="info"
          title="Form submission endpoint connects in Phase 4"
          description="Per our zero-fake-success engineering rule, this form does not simulate submission with a fake timer. Real POST /api/leads delivery (Zod + Cloudflare Turnstile + Upstash rate limit + Resend email) wires in Phase 4. Use the direct contact panel meanwhile."
        />

        <div className="space-y-1">
          <h2 className="font-heading text-[20px] font-bold text-[#171717]">
            {currentTab?.label}
          </h2>
          <p className="text-[14px] text-[#525252]">{currentTab?.subtitle}</p>
        </div>

        <form className="space-y-4" aria-label={`${currentTab?.label ?? "Contact"} form (Phase 4 pending)`}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField id="contact-fullname" label="Full Name" required>
              <Input name="fullName" placeholder="e.g. Rohan Deshmukh" disabled />
            </FormField>
            <FormField id="contact-restaurant" label="Restaurant / Cafe Name" required>
              <Input name="restaurantName" placeholder="e.g. Spice Route Kitchen" disabled />
            </FormField>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField id="contact-phone" label="Mobile Number" required helperText="10-digit Indian mobile (+91)">
              <IndiaPhoneInput name="phone" disabled />
            </FormField>
            <FormField id="contact-email" label="Work Email" required>
              <Input type="email" name="email" placeholder="owner@yourrestaurant.in" disabled />
            </FormField>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <FormField id="contact-city" label="City" required>
              <Input name="city" placeholder="e.g. Pune" disabled />
            </FormField>
            <FormField id="contact-outlets" label="Outlet Count">
              <Select name="outletCount" defaultValue="1" disabled>
                <option value="1">1 outlet</option>
                <option value="2-5">2–5 outlets</option>
                <option value="6+">6+ outlets</option>
              </Select>
            </FormField>
            <FormField id="contact-format" label="Format">
              <Select name="format" defaultValue="casual-dining" disabled>
                <option value="casual-dining">Casual Dining</option>
                <option value="cafe">Cafe &amp; Bakery</option>
                <option value="qsr">QSR / Food Court</option>
                <option value="other">Other</option>
              </Select>
            </FormField>
          </div>

          {intent === "pilot" ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField id="contact-tables" label="Table Count">
                <Select name="tableCount" defaultValue="15-35" disabled>
                  <option value="<15">Under 15 tables</option>
                  <option value="15-35">15–35 tables</option>
                  <option value="35+">35+ tables</option>
                </Select>
              </FormField>
              <FormField id="contact-readiness" label="Pilot Timeline">
                <Select name="pilotReadiness" defaultValue="30-days" disabled>
                  <option value="30-days">Within 30 days</option>
                  <option value="exploring">Exploring options</option>
                </Select>
              </FormField>
            </div>
          ) : null}

          <FormField id="contact-notes" label={intent === "general" ? "Your Question" : "Current POS / Key Pain Points (Optional)"}>
            <Textarea name="notes" rows={3} placeholder="Tell us about your peak dinner rush or current billing setup..." disabled />
          </FormField>

          <ConsentCheckbox
            id="contact-consent"
            disabled
            label="I consent to Truptra contacting me regarding this inquiry in line with the draft DPDP Privacy Policy (unchecked by default)."
          />

          <Button type="button" variant="primary" size="lg" disabled className="w-full">
            Submit Request (Wires in Phase 4 · /api/leads)
          </Button>
        </form>
      </div>

      {/* Right: Direct Contact Panel */}
      <aside className="space-y-5 lg:col-span-5">
        {whatsappChannelNotice && !whatsappUrl ? (
          <AlertBanner
            tone="warning"
            title="WhatsApp Number Not Configured Yet"
            description={
              <>
                <code className="font-mono text-[12px]">NEXT_PUBLIC_WHATSAPP_E164</code> is currently unset (placeholder:{" "}
                <code className="font-mono text-[12px]">{siteConfig.placeholders.whatsappE164}</code>). Once configured in Phase 4 / hosting env vars, click-to-chat activates automatically without rendering a broken <code className="font-mono text-[12px]">wa.me/undefined</code> URL.
              </>
            }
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
                  <p className="text-[13px] text-[#6B6B6B]">
                    Pending business number configuration ({siteConfig.placeholders.whatsappE164}).
                    Env key: <code className="font-mono text-[12px]">NEXT_PUBLIC_WHATSAPP_E164</code>.
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-[#E5E2DC] pt-4">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#C94A16]" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold text-[#171717]">Founder &amp; Support Email</p>
                {hasRealEmail ? (
                  <a
                    href={`mailto:${siteConfig.placeholders.contactEmail}`}
                    className="font-mono text-[13px] text-[#C94A16] underline-offset-4 hover:underline"
                  >
                    {siteConfig.placeholders.contactEmail}
                  </a>
                ) : (
                  <p className="font-mono text-[13px] text-[#6B6B6B]">
                    {siteConfig.placeholders.contactEmail} · {siteConfig.placeholders.supportEmail}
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

            <div className="flex items-start gap-3 border-t border-[#E5E2DC] pt-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold text-[#171717]">Cal.com Live Slot Embed</p>
                <p className="text-[13px] text-[#6B6B6B]">
                  Env-gated via <code className="font-mono text-[12px]">NEXT_PUBLIC_CAL_EMBED_URL</code> — omitted cleanly until configured (no broken iframe).
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[16px] border border-[#E5E2DC] bg-[#F3F1ED] p-6 space-y-3">
          <h3 className="font-heading text-[16px] font-bold text-[#171717]">
            What Happens Next
          </h3>
          <ol className="space-y-2.5 text-[14px] leading-[20px] text-[#525252]">
            <li className="flex gap-2.5">
              <span className="font-mono text-[12px] font-bold text-[#C94A16]">01</span>
              <span>Share your restaurant format, table count, and current billing setup.</span>
            </li>
            <li className="flex gap-2.5">
              <span className="font-mono text-[12px] font-bold text-[#C94A16]">02</span>
              <span>We reply within 1 business day to confirm whether Truptra fits your workflow today.</span>
            </li>
            <li className="flex gap-2.5">
              <span className="font-mono text-[12px] font-bold text-[#C94A16]">03</span>
              <span>Join a focused 15-minute walkthrough—no sales pressure and zero lock-in.</span>
            </li>
          </ol>
        </div>
      </aside>
    </div>
  );
}
