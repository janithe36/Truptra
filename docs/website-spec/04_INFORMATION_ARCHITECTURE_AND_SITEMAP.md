# 04 Information Architecture And Sitemap

> Source: Truptra Marketing Website Blueprint (uploaded DOCX). Brand-name override: Truptra, based on the uploaded final Antigravity prompt. Research date stated by source: December 29, 2026. Re-verify time-sensitive claims before publication.

### Phased Rollout Sitemap (Launch Essentials vs. Phase 2 vs. Future Expansion)

Shipping a focused 10-route v1 marketing site protects domain focus and avoids thin placeholder pages, while laying clean semantic URL paths for Phase 2 proof assets and Phase 3 programmatic city and comparison hubs (mirroring the organic growth architectures observed on pangat.online and dineomai.com).

| Rollout Phase | Route | Page Objective & Audience | Primary CTA | Core SEO Intent | | :--- | :--- | :--- | :--- | :--- | | Launch Essentials (v1) | / | Flagship conversion page: value prop, interactive 8-module simulator, 3-persona flow, honest readiness board, indicative pricing, FAQ | Explore Interactive Demo + Book a 15-Min Walkthrough | restaurant operating system india, dine-in restaurant pos kds qr india | | Launch Essentials (v1) | /product | Deep dive into all 7 dedicated surfaces (Guest QR, Floor Map, Station KDS, Waiter App, GST POS, Owner Analytics, Security/Integrations) with exact Phase 1–4 badges | Launch Interactive Sandbox | kitchen display system software india, qr table ordering waiter app pos | | Launch Essentials (v1) | /demo | Fullscreen interactive 8-module sandbox with shared live state + optional walkthrough booking below | Book Live 15-Min Walkthrough | restaurant pos interactive demo india | | Launch Essentials (v1) | /pricing | Transparent indicative tiers, Monthly/Annual + 18% GST Outlay Calculator, Founding Pilot card, Razorpay/WhatsApp pass-through rates | Apply for Founding Pilot | restaurant pos pricing india transparent | | Launch Essentials (v1) | /for-restaurants | Format-fit guide (Casual Dining, Cafes, Multi-Outlet, QSR/Food Courts) + honest disqualification checklist | Check Fit With Founders | cafe pos software india, casual dining floor management software | | Launch Essentials (v1) | /about | Mission, engineering principles (Mumbai cloud, RLS, integer paise, DPDP-first), open 4-phase public roadmap, founder profile | Talk to the Founders | [brand] restaurant technology india | | Launch Essentials (v1) | /contact | Real connected Walkthrough Booking, Founding Pilot Application, and direct India WhatsApp (+91) | Submit Request / Chat on WhatsApp | Branded demo & pilot intent | | Launch Essentials (v1) | /privacy, /terms, /cookies | Plain-language website & DPDP Act 2023 / Rules 2025 disclosures (tagged draft until Indian legal counsel sign-off) | Email Privacy Contact | Compliance & trust transparency | | Phase 2 (Post-Pilot) | /case-studies, /security, /integrations, /blog | Named pilot restaurant outcomes (published only after written consent & verified data), RLS/DPDP security brief, integration docs, operator blog | Book Demo | Mid-funnel hospitality ops & GST guides | | Future Expansion (Phase 3+) | /compare/[rival], /cities/[city], /tools/gst-calculator, /restaurant-websites | Honest comparison guides (vs-petpooja, vs-zoho-pos), city landing pages (pune, bengaluru, jaipur, ahmedabad), free Indian GST/food-cost tools, optional Category B website add-on | Start Free Trial | Programmatic local & comparison SEO |

### Mermaid Sitemap Diagram

```mermaid
flowchart TD
    Root["[DOMAIN] — Marketing Website (Category A SaaS)"]

    subgraph L1["Launch Essentials (Phase 1 — Build First)"]
        Home["/ Home"]
        Product["/product 7 Surfaces & Modules"]
        Demo["/demo Fullscreen 8-Module Sandbox"]
        Pricing["/pricing Indicative & Pilot Pricing"]
        Formats["/for-restaurants Format Fit Guide"]
        About["/about Mission & Public Roadmap"]
        Contact["/contact Book Demo & Pilot Intake"]
        Legal["/privacy · /terms · /cookies"]
    end

    subgraph L2["Phase 2 Expansion (Post-Pilot Proof)"]
        Cases["/case-studies Verified Pilot Results"]
        Security["/security RLS, Mumbai Cloud & DPDP"]
        Integrations["/integrations Razorpay, WhatsApp, Sheets"]
        Blog["/blog Indian Restaurant Ops Guides"]
    end

    subgraph L3["Future Expansion (Phase 3+)"]
        Compare["/compare/* Honest POS Comparisons"]
        Cities["/cities/* Pune, Bengaluru, Jaipur, etc."]
        Tools["/tools/* GST & Food Cost Calculators"]
        WebAddon["/restaurant-websites Optional Category B Add-On"]
    end

    subgraph Separate["Strictly Decoupled Web Properties"]
        SaaSApp["app.[DOMAIN] Multi-Tenant Restaurant OS"]
        DemoSite["demo.[DOMAIN] Optional Sample Restaurant Site (Cat B)"]
    end

    Root --> Home
    Root --> Product
    Root --> Demo
    Root --> Pricing
    Root --> Formats
    Root --> About
    Root --> Contact
    Root --> Legal
    Home -.-> L2
    L2 -.-> L3
    Demo -.->|"Future Live Pilot Auth"| SaaSApp
    WebAddon -.->|"Separate Category B Deploy"| DemoSite
```

### Navigation Architecture (Desktop and Mobile)

On desktop viewports (≥1024px), the sticky header avoids mega-menu bloat by limiting center navigation to five high-intent items (Product, Interactive Demo, For Restaurants, Pricing, Roadmap), flanked by the Truptra wordmark plus a subtle Early Access pill on the left and a WhatsApp link plus high-contrast Book Demo button on the right. Do not render a dead Sign In button until app.[DOMAIN] authentication is live. On mobile viewports (360px–768px), the top bar retains the compact brand mark, a condensed Demo pill, and a 44×44px menu toggle opening a focus-trapped drawer containing all routes and pinned bottom Chat on WhatsApp and Book 15-Min Walkthrough buttons.
