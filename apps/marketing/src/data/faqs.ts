import type { FaqItem } from "@/components/ui";

/**
 * 8 candid operator FAQs rendered on / and reused verbatim for FAQPage JSON-LD in Phase 4.
 * Aligned with docs/website-spec/05_HOMEPAGE_WIREFRAME_AND_INNER_PAGES_SPEC.md (Section 11).
 */
export const HOMEPAGE_FAQS: readonly FaqItem[] = [
  {
    id: "live-vs-pilot",
    question: "What is live today versus in pilot development?",
    answer:
      "Right now we have completed our Phase 0 system blueprint and are building the Phase 1 Core Dine-In MVP (Floor Map, Station KDS, Waiter App, Optional QR Menu, GST Counter POS, and Today's Live Overview) with our Founding Pilot Cohort. Phases 2–3 (CRM, Razorpay online split pay, WhatsApp Cloud API, GSTR-1 CSV) and Phase 4+ (Inventory, Swiggy/Zomato direct sync) are explicitly labeled as Planned or Roadmap.",
  },
  {
    id: "older-guests-qr",
    question: "Will older guests or families be forced to scan a QR code?",
    answer:
      "No. QR ordering is always optional and zero-login—guests are never forced to share a phone number just to read your menu. Keep printed menus on every table; captains punch manual orders into the Waiter App and every order flows into the exact same kitchen display and final GST bill.",
  },
  {
    id: "existing-hardware",
    question: "Do I have to buy proprietary POS hardware or new printers?",
    answer:
      "No. Truptra runs in modern browsers on the counter PC, laptop, Android tablets, staff smartphones, and 58mm/80mm USB or LAN thermal printers you already own. Phase 1 uses standard browser receipt printing, and Phase 2 adds a local silent ESC/POS print bridge.",
  },
  {
    id: "gst-5-vs-18",
    question: "How do 5% standalone GST and 18% hotel GST work—plus the 18% GST on SaaS?",
    answer:
      "In the POS, you can configure standalone restaurant GST at 5% (2.5% CGST + 2.5% SGST) or hotel specified premises at 18% (9% + 9%), with voluntary service charge OFF by default. On our own software subscription, Indian GST law requires 18% GST—and because standalone 5%-GST restaurants cannot claim Input Tax Credit on SaaS GST, we always display both pre-GST and total out-of-pocket GST-inclusive pricing upfront.",
  },
  {
    id: "wifi-drops",
    question: "What happens if restaurant Wi-Fi fluctuates during dinner service?",
    answer:
      "During Phase 1, we recommend a reliable dual-band router with a 4G/5G SIM hotspot backup for continuous KDS and QR syncing. A dedicated offline PWA billing queue and local ESC/POS silent print bridge are planned for Phase 2—we will never falsely claim native desktop offline SQLite on Day 1.",
  },
  {
    id: "zero-commission",
    question: "Do you charge any commission on table orders?",
    answer:
      "No—0% commission on dine-in and table orders. Counter UPI carries ₹0 MDR directly into your bank account. When online Razorpay payments roll out in Phase 2, payments run through your own verified merchant account so payouts settle directly to your bank (Razorpay's own standard gateway fees apply).",
  },
  {
    id: "swiggy-zomato",
    question: "Do you integrate with Swiggy and Zomato today?",
    answer:
      "Not yet. Direct Swiggy, Zomato, and ONDC order injection sits on our Phase 4+ roadmap. If you operate a delivery-only cloud kitchen getting 70%+ of orders from aggregators, we candidly recommend waiting for Phase 4+ or using an established aggregator-focused POS today.",
  },
  {
    id: "guest-data-ownership",
    question: "Who owns our guest profiles, menu, and sales data?",
    answer:
      "You do—100%. Under our DPDP Act 2023 / Rules 2025-aligned design, your restaurant remains the Data Fiduciary for guest dining records while Truptra acts strictly as your software technology provider. Marketing messages only go to guests with explicit recorded opt-in consent, and you can export or leave without lock-in.",
  },
] as const;

export const PRICING_FAQS: readonly FaqItem[] = [
  {
    id: "indicative-pricing",
    question: "Why are these prices labeled 'Indicative Pre-Launch Pricing'?",
    answer:
      "Because we are validating final commercial packaging with our Founding Pilot Cohort rather than locking arbitrary pricing behind sales calls. Any founding pilot terms agreed with early partners are honored honestly in writing with zero hidden add-ons.",
  },
  {
    id: "itc-note",
    question: "Why do you show ₹1,178.82 instead of only ₹999?",
    answer:
      "Most standalone Indian restaurants charge 5% GST without Input Tax Credit (ITC). That means 18% GST on SaaS software is a real out-of-pocket monthly expense—₹999 + ₹179.82 GST = ₹1,178.82/mo. Showing both numbers prevents bill shock on your first invoice.",
  },
  {
    id: "annual-billing",
    question: "How does Annual billing save 2 months?",
    answer:
      "Annual plans are priced at 10× the monthly base rate (giving 2 months free): Starter is ₹9,990/yr (+ 18% GST = ₹11,788.20/yr), Growth is ₹17,990/yr (+ 18% GST = ₹21,228.20/yr), and Multi-Branch Scale is ₹14,990/branch/yr (+ 18% GST = ₹17,688.20/branch/yr, min 3 branches).",
  },
  {
    id: "whatsapp-passthrough",
    question: "Are WhatsApp message charges included in the subscription?",
    answer:
      "No—Meta WhatsApp Cloud API messages (Planned · Phase 3) are billed directly at transparent Meta India pass-through rates: ₹0.1150 per utility message and ₹0.8631 per marketing message ex-GST (18% GST extra). For example, 100 marketing messages + 18% GST = ₹101.85 exact.",
  },
] as const;
