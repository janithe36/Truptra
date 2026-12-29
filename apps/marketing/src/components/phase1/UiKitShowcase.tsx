"use client";

import * as React from "react";
import {
  INDICATIVE_PLANS,
  INDICATIVE_PRICING_DISCLAIMER,
  type BillingCycle,
} from "@/config/pricing";
import { calculateWhatsAppCampaignCost, formatInr } from "@/lib/money";
import {
  ActionDrawer,
  AlertBanner,
  Badge,
  BillingCycleSwitch,
  BrandLogo,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ComparisonTable,
  ConsentCheckbox,
  DesktopPosFrame,
  DietaryMarker,
  FaqAccordion,
  FormField,
  IndiaPhoneInput,
  Input,
  KdsTabletFrame,
  Modal,
  PhoneFrame,
  PricingCard,
  SegmentedTabContent,
  SegmentedTabs,
  Select,
  Textarea,
  type ComparisonRow,
  type FaqItem,
} from "@/components/ui";

const DEMO_COMPARISON_ROWS: readonly ComparisonRow[] = [
  {
    criteria: "Station KDS Inclusion",
    truptra: { status: "yes", label: "Included in core dine-in plan (Phase 1)" },
    legacyBundles: { status: "partial", label: "Often billed as a paid add-on" },
    basicCounter: { status: "no", label: "Typically absent on counter tiers" },
  },
  {
    criteria: "Optional Zero-Signup QR",
    truptra: { status: "yes", label: "No forced phone login; waiter fallback" },
    legacyBundles: { status: "partial", label: "Varies by vendor add-on" },
    basicCounter: { status: "partial", label: "Basic static QR on some plans" },
  },
  {
    criteria: "GST & Pricing Clarity",
    truptra: { status: "yes", label: "Pre-GST + 18% GST shown upfront" },
    legacyBundles: { status: "no", label: "Demo-gated quotes common" },
    basicCounter: { status: "yes", label: "Published flat rates" },
  },
];

const DEMO_FAQS: readonly FaqItem[] = [
  {
    id: "phase-1-scope",
    question: "Is this the final homepage?",
    answer:
      "No. This is the Phase 1 Core UI Kit verification workbench confirming tokens, typography, contrast, and all 13 interactive primitives before Phase 2 builds the 11-section Homepage and 9 Launch-Essential routes.",
  },
  {
    id: "currency-math",
    question: "How does currency math avoid floating-point drift?",
    answer:
      "All INR, GST, discount, and split-bill math runs in integer paise (₹1.00 = 100 paise) inside src/lib/money.ts, and Meta WhatsApp India rates run in integer 1/10,000-rupee units (8631 = ₹0.8631) rounded half-up once to paise.",
  },
];

export function UiKitShowcase() {
  const [cycle, setCycle] = React.useState<BillingCycle>("monthly");
  const [activeTab, setActiveTab] = React.useState("overview");
  const [modalOpen, setModalOpen] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [resetCount, setResetCount] = React.useState(0);
  const [samplePhone, setSamplePhone] = React.useState("");
  const [sampleConsent, setSampleConsent] = React.useState(false);

  const wa100 = calculateWhatsAppCampaignCost(100, "marketing");
  const phoneError =
    samplePhone.length > 0 && !/^\d{10}$/.test(samplePhone)
      ? "Enter a valid 10-digit Indian mobile number."
      : undefined;

  return (
    <div className="space-y-12">
      {/* Phase 1 status banner */}
      <AlertBanner
        tone="info"
        title="Phase 1 — Foundation, Design Tokens & Core UI Kit Verification Shell"
        description="Every token, button, tab, modal, drawer, switch, accordion, badge, and dietary marker below matches docs/website-spec/07_BRAND_AGNOSTIC_DESIGN_SYSTEM.md. The full 11-section Homepage and 9 inner routes land in Phase 2."
      />

      {/* BrandLogo, Buttons, Badges, Dietary Markers */}
      <section aria-labelledby="ui-primitives-heading" className="space-y-6">
        <div className="space-y-1">
          <h2
            id="ui-primitives-heading"
            className="font-heading text-[24px] font-bold leading-[32px] tracking-[-0.02em] text-[#171717]"
          >
            Core Primitives
          </h2>
          <p className="text-[15px] text-[#525252]">
            Light surface tokens, accessible status pairings, FSSAI markers, and touch-safe buttons (≥44px).
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>BrandLogo &amp; Buttons</CardTitle>
              <CardDescription>
                Provisional working brand mark without a registered trademark symbol, plus all CTA variants.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <BrandLogo showTag />
                <span className="inline-flex rounded-[8px] bg-[#0C0D10] px-3 py-2">
                  <BrandLogo tone="dark" showTag compact />
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <Button variant="primary" size="md" onClick={() => setModalOpen(true)}>
                  Open Modal
                </Button>
                <Button variant="secondary" size="md" onClick={() => setDrawerOpen(true)}>
                  Open Drawer
                </Button>
                <Button variant="outline" size="md" onClick={() => setResetCount((c) => c + 1)}>
                  Test Action ({resetCount})
                </Button>
                <Button variant="whatsapp" size="md" onClick={() => setActiveTab("kds")}>
                  Jump to KDS Tab
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setCycle(cycle === "monthly" ? "annual" : "monthly")}>
                  Toggle Cycle
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Readiness Badges &amp; FSSAI Markers</CardTitle>
              <CardDescription>
                Every status pairs an explicit icon or dot with readable text labels.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge variant="available">Available Now</Badge>
                <Badge variant="mvp-dev">Core MVP · Phase 1</Badge>
                <Badge variant="planned">Planned · Phase 2</Badge>
                <Badge variant="roadmap">Roadmap · Phase 4</Badge>
                <Badge variant="simulation">Sample Data</Badge>
                <Badge variant="danger">Needs Help</Badge>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <DietaryMarker type="VEG" showLabel />
                <DietaryMarker type="VEG" isJain showLabel />
                <DietaryMarker type="NON_VEG" showLabel />
                <DietaryMarker type="EGG" showLabel />
              </div>
              <p className="rounded-[8px] border border-[#E5E2DC] bg-[#F3F1ED] px-3 py-2 font-mono text-[12px] text-[#171717] tabular-nums">
                100 Meta WhatsApp marketing msgs + 18% GST = {formatInr(wa100.totalPaise)} (ex-GST {formatInr(wa100.subtotalPaise)} + GST {formatInr(wa100.gstPaise)})
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* SegmentedTabs + DeviceFrames (Light & KDS Dark) */}
      <section aria-labelledby="frames-heading" className="space-y-4">
        <h2
          id="frames-heading"
          className="font-heading text-[24px] font-bold leading-[32px] tracking-[-0.02em] text-[#171717]"
        >
          SegmentedTabs &amp; Device Frames
        </h2>

        <SegmentedTabs
          ariaLabel="Preview device frame variants"
          value={activeTab}
          onValueChange={setActiveTab}
          items={[
            { value: "overview", label: "Desktop Counter", badge: "POS" },
            { value: "kds", label: "Kitchen KDS Dark", badge: "DARK" },
            { value: "mobile", label: "Phone Frame", badge: "375px" },
          ]}
        >
          <SegmentedTabContent value="overview">
            <DesktopPosFrame
              title="Counter POS · Sample Frame"
              readinessLabel="Core MVP · Phase 1"
              onReset={() => setResetCount((c) => c + 1)}
            >
              <div className="p-6 text-[14px] text-[#525252] flex flex-wrap items-center justify-between gap-2">
                <span>Persistent simulation banner rendered above counter frame.</span>
                <span className="font-mono text-[#171717] tabular-nums">
                  Reset clicks: {resetCount}
                </span>
              </div>
            </DesktopPosFrame>
          </SegmentedTabContent>
          <SegmentedTabContent value="kds">
            <KdsTabletFrame
              title="KDS · Tandoor / Curry / Drinks"
              readinessLabel="Core MVP · Phase 1"
              onReset={() => setResetCount((c) => c + 1)}
            >
              <div className="p-6 text-[14px] text-[#A1A6B3] flex flex-wrap items-center justify-between gap-2">
                <span>Dark matte #0C0D10 surface with high-contrast #F5F5F7 text.</span>
                <span className="font-mono text-[#86EFAC] tabular-nums">
                  SLA &lt;5m GREEN · Reset: {resetCount}
                </span>
              </div>
            </KdsTabletFrame>
          </SegmentedTabContent>
          <SegmentedTabContent value="mobile">
            <PhoneFrame
              readinessLabel="Core MVP · Phase 1"
              onReset={() => setResetCount((c) => c + 1)}
            >
              <div className="p-5 text-[14px] text-[#525252] space-y-2">
                <p className="font-semibold text-[#171717]">Table 05 · Optional QR Menu</p>
                <p>No forced phone login. Full 8-module simulator builds in Phase 3.</p>
              </div>
            </PhoneFrame>
          </SegmentedTabContent>
        </SegmentedTabs>
      </section>

      {/* PricingCard & BillingCycleSwitch */}
      <section aria-labelledby="pricing-preview-heading" className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2
              id="pricing-preview-heading"
              className="font-heading text-[24px] font-bold leading-[32px] tracking-[-0.02em] text-[#171717]"
            >
              Pricing Cards &amp; Billing Switch
            </h2>
            <p className="text-[14px] text-[#525252]">
              Integer-paise pre-GST and + 18% GST totals rendered in tabular-nums.
            </p>
          </div>
          <BillingCycleSwitch cycle={cycle} onCycleChange={setCycle} />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {INDICATIVE_PLANS.map((plan) => (
            <PricingCard key={plan.id} plan={plan} cycle={cycle} showGstInclusive />
          ))}
        </div>

        <p className="text-[13px] leading-[19px] text-[#6B6B6B]">
          *{INDICATIVE_PRICING_DISCLAIMER}
        </p>
      </section>

      {/* ComparisonTable + FormField + FaqAccordion */}
      <section aria-labelledby="table-forms-heading" className="space-y-8">
        <h2
          id="table-forms-heading"
          className="font-heading text-[24px] font-bold leading-[32px] tracking-[-0.02em] text-[#171717]"
        >
          Comparison Table, Form Controls &amp; FAQ Accordion
        </h2>

        <ComparisonTable
          rows={DEMO_COMPARISON_ROWS}
          footnote="Sample Phase 1 primitive preview. Full 7-criteria fair comparison table lands in Phase 2."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Accessible FormField Controls</CardTitle>
              <CardDescription>
                Live client-side validation preview (connected POST /api/leads ships in Phase 4).
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField id="ui-sample-name" label="Owner Name" required>
                <Input placeholder="e.g. Rohan Deshmukh" />
              </FormField>
              <FormField
                id="ui-sample-phone"
                label="Mobile Number"
                required
                helperText="10-digit Indian mobile number (+91)"
                error={phoneError}
              >
                <IndiaPhoneInput
                  value={samplePhone}
                  onChange={(e) => setSamplePhone(e.target.value.replace(/\D/g, ""))}
                />
              </FormField>
              <FormField id="ui-sample-format" label="Restaurant Format">
                <Select defaultValue="casual-dining">
                  <option value="casual-dining">Casual Dining (15–60 tables)</option>
                  <option value="cafe">Cafe &amp; Bakery</option>
                  <option value="multi-outlet">2–10 Outlet Brand</option>
                </Select>
              </FormField>
              <FormField id="ui-sample-notes" label="Notes">
                <Textarea placeholder="Tell us about your peak dinner rush..." rows={2} />
              </FormField>
              <ConsentCheckbox
                id="ui-sample-consent"
                checked={sampleConsent}
                onChange={(e) => setSampleConsent(e.target.checked)}
                label="Sample DPDP consent checkbox preview (unchecked by default)."
              />
            </CardContent>
          </Card>

          <div className="space-y-4">
            <FaqAccordion items={DEMO_FAQS} defaultValue="phase-1-scope" />
            <AlertBanner
              tone="warning"
              title="Notice on Alerts"
              description="Warning uses role='status' (polite); Error uses role='alert' (assertive)."
            />
            <AlertBanner
              tone="error"
              title="Sample Error Banner"
              description="Inline error banner paired with explicit icon and text."
            />
          </div>
        </div>
      </section>

      <Modal
        open={modalOpen}
        onOpenChange={setModalOpen}
        title="Accessible Modal Preview"
        description="Keyboard focus is trapped inside this Radix Dialog; press Escape to close and return focus."
      >
        <p className="text-[14px] leading-[22px] text-[#525252]">
          This modal becomes the 80mm thermal invoice preview and Manager PIN prompt in Phase 3.
        </p>
        <div className="mt-5 flex justify-end">
          <Button variant="primary" size="md" onClick={() => setModalOpen(false)}>
            Close Modal
          </Button>
        </div>
      </Modal>

      <ActionDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title="Action Drawer Preview"
        description="Right-side slide-over drawer used by Floor Map tables in Phase 3."
      >
        <div className="space-y-4 text-[14px] text-[#525252]">
          <p>
            Swipe-friendly 44px controls, keyboard Esc close, and focus restoration built in.
          </p>
          <Button variant="outline" size="md" className="w-full" onClick={() => setDrawerOpen(false)}>
            Close Drawer
          </Button>
        </div>
      </ActionDrawer>
    </div>
  );
}
