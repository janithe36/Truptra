"use client";

import * as React from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, MessageCircle, RefreshCw, ShieldAlert } from "lucide-react";
import { buildWhatsAppUrl, isConfiguredValue, siteConfig } from "@/config/site";
import {
  PAIN_POINT_CHOICES,
  formatZodFieldErrors,
  leadRequestSchema,
  type LeadIntent,
} from "@/lib/schemas";
import { Button } from "@/components/ui/Button";
import {
  ConsentCheckbox,
  FormField,
  IndiaPhoneInput,
  Input,
  Select,
  Textarea,
} from "@/components/ui/FormField";
import { cn } from "@/lib/utils";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        },
      ) => string;
      reset: (widgetId?: string) => void;
      remove?: (widgetId?: string) => void;
    };
  }
}

export interface LeadCaptureFormProps {
  intent: LeadIntent;
  compact?: boolean;
  idPrefix?: string;
}

function makeIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `idem-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function getSafeCalEmbedUrl(): string | null {
  const raw = siteConfig.env.calEmbedUrl;
  if (!isConfiguredValue(raw)) return null;
  if (raw.startsWith("https://app.cal.com/") || raw.startsWith("https://cal.com/")) {
    return raw;
  }
  return null;
}

export function LeadCaptureForm({
  intent,
  compact = false,
  idPrefix = "lead",
}: LeadCaptureFormProps) {
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? "";
  const turnstileContainerRef = React.useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = React.useRef<string | undefined>(undefined);
  const idempotencyKeyRef = React.useRef<string>(makeIdempotencyKey());
  const inFlightRef = React.useRef(false);

  const [fullName, setFullName] = React.useState("");
  const [restaurantName, setRestaurantName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [city, setCity] = React.useState("");
  const [outletCount, setOutletCount] = React.useState<"1" | "2-5" | "6+">("1");
  const [format, setFormat] = React.useState<"casual-dining" | "cafe" | "qsr" | "other">(
    "casual-dining",
  );
  const [currentPos, setCurrentPos] = React.useState("");
  const [tableCount, setTableCount] = React.useState<"<15" | "15-35" | "35+">("15-35");
  const [pilotReadiness, setPilotReadiness] = React.useState<"within-30-days" | "exploring">(
    "within-30-days",
  );
  const [painPoints, setPainPoints] = React.useState<string[]>([]);
  const [notes, setNotes] = React.useState("");
  const [consent, setConsent] = React.useState(false);
  const [website, setWebsite] = React.useState(""); // honeypot
  const [turnstileToken, setTurnstileToken] = React.useState("");

  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const [successRef, setSuccessRef] = React.useState<string | null>(null);

  const whatsappUrl = buildWhatsAppUrl();
  const calUrl = getSafeCalEmbedUrl();

  // Render Cloudflare Turnstile widget strictly when NEXT_PUBLIC_TURNSTILE_SITE_KEY is configured
  React.useEffect(() => {
    if (!turnstileSiteKey || !turnstileContainerRef.current) return;

    let cancelled = false;
    const mountWidget = () => {
      if (cancelled || !turnstileContainerRef.current || !window.turnstile) return;
      if (turnstileWidgetIdRef.current) return;
      turnstileWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
        sitekey: turnstileSiteKey,
        callback: (token) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(""),
        "error-callback": () => setTurnstileToken(""),
      });
    };

    if (window.turnstile) {
      mountWidget();
    } else {
      const existing = document.querySelector<HTMLScriptElement>(
        'script[src^="https://challenges.cloudflare.com/turnstile/v0/api.js"]',
      );
      if (existing) {
        existing.addEventListener("load", mountWidget, { once: true });
      } else {
        const script = document.createElement("script");
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.defer = true;
        script.onload = mountWidget;
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      if (turnstileWidgetIdRef.current && window.turnstile?.remove) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = undefined;
      }
    };
  }, [turnstileSiteKey]);

  const togglePainPoint = (label: string) => {
    setPainPoints((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label],
    );
  };

  async function submitLead(): Promise<void> {
    if (inFlightRef.current) return;
    setSubmitError(null);
    setFieldErrors({});

    const payload = {
      intent,
      fullName,
      restaurantName,
      phone,
      email,
      city,
      outletCount,
      format,
      currentPos,
      notes,
      tableCount: intent === "PILOT_APPLICATION" ? tableCount : undefined,
      painPoints: intent === "PILOT_APPLICATION" ? painPoints : [],
      pilotReadiness: intent === "PILOT_APPLICATION" ? pilotReadiness : undefined,
      consent,
      turnstileToken,
      idempotencyKey: idempotencyKeyRef.current,
      website,
    };

    // Client-side validation (server re-validates identically)
    const parsed = leadRequestSchema.safeParse(payload);
    if (!parsed.success) {
      setFieldErrors(formatZodFieldErrors(parsed.error));
      setSubmitError("Please review the highlighted fields before submitting.");
      return;
    }

    inFlightRef.current = true;
    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      } | null;

      if (res.status === 201 && data?.ok && data.referenceId) {
        setSuccessRef(data.referenceId);
        idempotencyKeyRef.current = makeIdempotencyKey();
        return;
      }

      if (res.status === 400 && data?.fieldErrors) {
        setFieldErrors(data.fieldErrors);
      }

      setSubmitError(
        data?.error ||
          "We could not deliver your request right now. Please retry or contact us via WhatsApp.",
      );
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.reset(turnstileWidgetIdRef.current);
        setTurnstileToken("");
      }
    } catch {
      setSubmitError(
        "Network error while submitting your request. Nothing was sent — please retry or reach us on WhatsApp.",
      );
    } finally {
      inFlightRef.current = false;
      setSubmitting(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void submitLead();
  }

  if (successRef) {
    return (
      <div
        role="status"
        data-testid="lead-success"
        className="rounded-[12px] border border-[#15803D]/35 bg-[#DCFCE7]/50 p-6 space-y-4"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#15803D]" aria-hidden="true" />
          <div className="space-y-1.5">
            <h3 className="font-heading text-[20px] font-bold text-[#14532D]">
              {intent === "PILOT_APPLICATION"
                ? "Founding Pilot Application Received"
                : "Request Received"}
            </h3>
            <p className="font-mono text-[13px] font-semibold text-[#14532D]">
              Reference ID: {successRef}
            </p>
            <p className="text-[14px] leading-[21px] text-[#14532D]">
              {intent === "PILOT_APPLICATION"
                ? "Our team reviews Founding Pilot applications personally within 1 business day (IST). This confirms receipt of your application — not instant account activation."
                : "Our builders reply personally within 1 business day (IST) — no outsourced call centers or hard sales pitch."}
            </p>
          </div>
        </div>

        {calUrl ? (
          <div className="overflow-hidden rounded-[12px] border border-[#E5E2DC] bg-white">
            <p className="border-b border-[#E5E2DC] bg-[#FAF9F7] px-4 py-2 font-mono text-[11px] font-semibold uppercase text-[#525252]">
              Optional: Pick a 15-Minute IST Walkthrough Slot
            </p>
            <iframe
              src={calUrl}
              title="Schedule a 15-minute Truptra walkthrough"
              className="h-[460px] w-full border-0"
              loading="lazy"
            />
          </div>
        ) : null}

        <Button
          type="button"
          variant="outline"
          size="md"
          onClick={() => {
            setSuccessRef(null);
            setFullName("");
            setRestaurantName("");
            setPhone("");
            setEmail("");
            setCity("");
            setCurrentPos("");
            setNotes("");
            setPainPoints([]);
            setConsent(false);
            setTurnstileToken("");
          }}
        >
          Submit Another Inquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Hidden honeypot trap — real users never fill this */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Leave this field blank</label>
        <input
          id={`${idPrefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {submitError ? (
        <div
          role="alert"
          data-testid="lead-error-alert"
          className="rounded-[12px] border border-[#B91C1C]/40 bg-[#FEE2E2]/80 p-4 text-[#7F1D1D] space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p className="text-[14px] font-medium leading-[20px]">{submitError}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={submitting}
              onClick={() => void submitLead()}
            >
              <RefreshCw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Retry Submission</span>
            </Button>
            {whatsappUrl ? (
              <Button asChild variant="whatsapp" size="sm">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </Button>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField
          id={`${idPrefix}-fullname`}
          label="Full Name"
          required
          error={fieldErrors.fullName}
        >
          <Input
            name="fullName"
            placeholder="e.g. Rohan Deshmukh"
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </FormField>
        <FormField
          id={`${idPrefix}-restaurant`}
          label="Restaurant / Cafe Name"
          required
          error={fieldErrors.restaurantName}
        >
          <Input
            name="restaurantName"
            placeholder="e.g. Spice Route Kitchen"
            value={restaurantName}
            onChange={(e) => setRestaurantName(e.target.value)}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField
          id={`${idPrefix}-phone`}
          label="Mobile Number"
          required
          helperText="10-digit Indian mobile (+91)"
          error={fieldErrors.phone}
        >
          <IndiaPhoneInput
            name="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
          />
        </FormField>
        <FormField
          id={`${idPrefix}-email`}
          label="Work Email"
          required
          error={fieldErrors.email}
        >
          <Input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="owner@yourrestaurant.in"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </FormField>
      </div>

      <div className={cn("grid grid-cols-1 gap-4", compact ? "sm:grid-cols-2" : "sm:grid-cols-3")}>
        <FormField id={`${idPrefix}-city`} label="City" required error={fieldErrors.city}>
          <Input
            name="city"
            placeholder="e.g. Pune"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </FormField>
        <FormField id={`${idPrefix}-outlets`} label="Outlet Count">
          <Select
            name="outletCount"
            value={outletCount}
            onChange={(e) => setOutletCount(e.target.value as "1" | "2-5" | "6+")}
          >
            <option value="1">1 outlet</option>
            <option value="2-5">2–5 outlets</option>
            <option value="6+">6+ outlets</option>
          </Select>
        </FormField>
        {!compact ? (
          <FormField id={`${idPrefix}-format`} label="Format">
            <Select
              name="format"
              value={format}
              onChange={(e) =>
                setFormat(e.target.value as "casual-dining" | "cafe" | "qsr" | "other")
              }
            >
              <option value="casual-dining">Casual Dining</option>
              <option value="cafe">Cafe &amp; Bakery</option>
              <option value="qsr">QSR / Food Court</option>
              <option value="other">Other</option>
            </Select>
          </FormField>
        ) : null}
      </div>

      {intent === "PILOT_APPLICATION" ? (
        <div className="space-y-4 rounded-[12px] border border-[#E5E2DC] bg-[#FAF9F7] p-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField id={`${idPrefix}-tables`} label="Table Count">
              <Select
                name="tableCount"
                value={tableCount}
                onChange={(e) => setTableCount(e.target.value as "<15" | "15-35" | "35+")}
              >
                <option value="<15">Under 15 tables</option>
                <option value="15-35">15–35 tables</option>
                <option value="35+">35+ tables</option>
              </Select>
            </FormField>
            <FormField id={`${idPrefix}-readiness`} label="Pilot Timeline">
              <Select
                name="pilotReadiness"
                value={pilotReadiness}
                onChange={(e) =>
                  setPilotReadiness(e.target.value as "within-30-days" | "exploring")
                }
              >
                <option value="within-30-days">Within 30 days</option>
                <option value="exploring">Exploring options</option>
              </Select>
            </FormField>
          </div>

          <fieldset className="space-y-2">
            <legend className="text-[13px] font-semibold text-[#171717]">
              Key Pain Points (select any)
            </legend>
            <div className="flex flex-wrap gap-2">
              {PAIN_POINT_CHOICES.map((label) => {
                const selected = painPoints.includes(label);
                return (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => togglePainPoint(label)}
                    className={cn(
                      "min-h-[38px] rounded-full border px-3 text-[12px] font-semibold transition-colors cursor-pointer",
                      selected
                        ? "border-[#171717] bg-[#171717] text-white"
                        : "border-[#C7C2B8] bg-white text-[#525252] hover:text-[#171717]",
                    )}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>
      ) : null}

      {!compact ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField id={`${idPrefix}-pos`} label="Current POS (Optional)">
            <Input
              name="currentPos"
              placeholder="e.g. Manual KOT / Petpooja / Other"
              value={currentPos}
              onChange={(e) => setCurrentPos(e.target.value)}
            />
          </FormField>
          <FormField
            id={`${idPrefix}-notes`}
            label={intent === "INQUIRY" ? "Your Question" : "Peak Rush Notes (Optional)"}
            error={fieldErrors.notes}
          >
            <Textarea
              name="notes"
              rows={2}
              placeholder="Tell us about your peak dinner shift or setup..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="min-h-[44px]"
            />
          </FormField>
        </div>
      ) : null}

      {/* Turnstile widget slot (fixed min-height for CLS = 0.00) */}
      <div className="min-h-[68px] flex items-center">
        {turnstileSiteKey ? (
          <div ref={turnstileContainerRef} />
        ) : (
          <p className="flex w-full items-start gap-2 rounded-[8px] border border-[#E5E2DC] bg-[#F3F1ED] px-3.5 py-2.5 text-[12px] leading-[18px] text-[#525252]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" aria-hidden="true" />
            <span>
              Anti-spam verification (<code className="font-mono">NEXT_PUBLIC_TURNSTILE_SITE_KEY</code>) is not configured in this environment yet — live submissions will stay honestly blocked until Turnstile, Upstash Redis, and Resend credentials are added.
            </span>
          </p>
        )}
      </div>

      <ConsentCheckbox
        id={`${idPrefix}-consent`}
        checked={consent}
        onChange={(e) => setConsent(e.target.checked)}
        error={fieldErrors.consent}
        label={
          <>
            I consent to {siteConfig.brandName} contacting me regarding this inquiry in line with the draft{" "}
            <Link href="/privacy" className="font-semibold text-[#A93B0E] underline underline-offset-4">
              DPDP Privacy Policy
            </Link>
            . (Unchecked by default.)
          </>
        }
      />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={submitting}
        className="w-full"
      >
        {submitting
          ? "Sending securely..."
          : intent === "PILOT_APPLICATION"
            ? "Submit Founding Pilot Application"
            : intent === "DEMO"
              ? "Request 15-Min Walkthrough"
              : "Send Inquiry"}
      </Button>
    </form>
  );
}
