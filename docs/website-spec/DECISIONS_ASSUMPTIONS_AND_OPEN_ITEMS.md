# Decisions Assumptions And Open Items

> Source: Truptra Marketing Website Blueprint (uploaded DOCX). Brand-name override: Truptra, based on the uploaded final Antigravity prompt. Research date stated by source: December 29, 2026. Re-verify time-sensitive claims before publication.

### Founder Decision & Blocker Register

| ID | Decision / Open Item | Current Safe Spec Default | Evidence-Based Recommendation | Owner | Required Gate |
| --- | --- | --- | --- | --- | --- |
| DEC-01 | Final Brand Name, Trademark & Domain | Truptra, [DOMAIN] (Truptra is a provisional working brand; this source flags existing restaurant-tech uses and a June 2026 USPTO filing; legal clearance unresolved) | Complete IP India (Classes 9, 42, 35), MCA V3, and WIPO clearance via Indian IP counsel before buying production domains or printing QR collateral. | Founder + IP Attorney | Before Production DNS Cutover |
| DEC-02 | Company Structure & DPIIT Recognition | [LEGAL_ENTITY_NAME] | Incorporate as Private Limited Company (if planning equity funding/ESOPs) or LLP (if strictly bootstrapped under ₹40L turnover) after validating demand via 30–50 owner interviews. | Founder + CA/CS | Before First Paid Invoice |
| DEC-03 | Validated Final Pricing & Setup Fee | Indicative ₹999 / ₹1,799 / ₹1,499 per branch/mo + Founding Pilot offer | Test price elasticity during pilot discovery, explicitly factoring in non-recoverable 18% GST for 5%-GST standalone Indian outlets and Zoho POS's ₹0 (≤₹12L) / ₹499–₹1,099/mo anchor. Reject Video 2's ₹70,000 agency setup figure. | Founder | End of Pilot Cohort |
| DEC-04 | Launch Pilot Geography | [PILOT_CITY_TBD] | Focus initial founder-led pilot sales in one dense dine-in city (e.g., Pune—Koregaon Park, Baner, Viman Nagar, Wakad, where the 2026 IJRPR survey of 1,650 outlets highlighted fragmented POS adoption and support-driven churn, or Bengaluru/Jaipur) before expanding regionally. | Founder | Before Paid Ads / City SEO |
| DEC-05 | Lead Infrastructure Credentials | Resend email + optional Webhook / Cal.com | Provision Resend verified domain, Cloudflare Turnstile keys, Upstash Redis free tier, and dedicated WhatsApp Business number ([WHATSAPP_E164]) during Phase 4 staging. | Founder / Dev | Phase 4 Build |
| DEC-06 | Legal Policies & DPDP Sign-Off | Draft banners on /privacy, /terms, /cookies | Engage Indian tech counsel to approve Terms, Privacy Policy, and Restaurant Data Processing Agreement (DPA) ahead of India's May 13, 2027 full DPDP Rules 2025 compliance date. | Indian Tech Lawyer | Before Public Paid Billing |
| DEC-07 | Optional Category B Restaurant Website Add-On | Decoupled in File 18; excluded from v1 nav | Evaluate post-Phase 2 whether to offer Billzova-style commission-free restaurant websites (₹9,990–₹14,990 one-time + active OS plan) as a retention wedge and viral footer loop. | Founder | Post-Phase 2 |

### Explicit Research Limitations & Assumptions

Automated root fetches on December 29, 2026 were blocked by anti-bot walls on several incumbent homepages (petpooja.com/poss, restroworks.com, billzova.com, desiderapureveg.com root, owner.com, reelo.io, explorex.co, foodics.com, qlub.io, lightspeedhq.com, touchbistro.com, spoton.com); those audits rely on live indexed pages, directly browsed official subpages, and dated late-2026 pricing checks. Before approving final visual micro-polish, founders should spend 15 minutes manually tapping through pangat.online, dineomai.com, zoho.com/en-in/pos/restaurants/, and desiderapureveg.com on a real smartphone. All third-party competitor pricing figures cited from comparison blogs (such as Restroworks' estimated enterprise cost range and competitor review analyses) are explicitly treated as indicative market signals rather than audited vendor quotes. Finally, this specification assumes zero live paying outlets at launch; verified pilot logos and named restaurant metrics must only replace placeholders after real deployment and written merchant consent.

## Critical Clarification: Truptra Name Screening Is Unresolved

The two uploaded source materials contain conflicting preliminary statements. The pasted Markdown says open-web screening found no active Indian/global software or restaurant conflicts, while the blueprint's DEC-01 decision row refers to existing restaurant-tech uses and a June 2026 USPTO filing. Neither statement is an official clearance, and the materials do not resolve the discrepancy.

**Safe implementation rule:** use `Truptra` only as a provisional working/customer-facing design label for development; do not use `®`, do not describe the name as legally available, and do not treat the brand as cleared for production launch. Complete official IP India wordmark and phonetic searches, MCA V3 name checks, relevant international searches where needed, live domain checks, and an Indian IP attorney review before registration, advertising at scale, printing QR collateral, or production DNS cutover. Keep the name centralized in `src/config/site.ts` so it can be changed without rewriting page content.

