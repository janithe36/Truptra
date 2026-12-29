# 10 Asset And Image Manifest

> Source: Truptra Marketing Website Blueprint (uploaded DOCX). Brand-name override: Truptra, based on the uploaded final Antigravity prompt. Research date stated by source: December 29, 2026. Re-verify time-sensitive claims before publication.

### UI-First Asset Strategy & Commercial Licensing Policy

Audit benchmarks (Pangat.online, DineomAI, FoodNex, Hexael POS) demonstrate that crisp, rendered interactive UI outperforms generic smiling-staff stock photography on Indian POS websites. Accordingly, over 75% of visual surfaces are pure HTML/CSS/SVG interactive components—weighing zero image kilobytes, scaling crisply on Retina displays, and switching seamlessly between Light Mode and KDS Dark Mode. Curated commercial photography (sourced strictly from Unsplash, Pexels, or Foodiesfeed under commercial no-attribution licenses) is restricted to the 8 sample Indian dish thumbnails inside the QR menu simulator and 4 authentic hospitality scenes on /for-restaurants. All external images must be downloaded locally into public/images/ (never hotlinked via Unsplash API), served through Next.js <Image> in AVIF/WebP with explicit aspect ratios (CLS = 0.00), and catalogued in public/images/LICENSE_LOG.md. Real production screenshots replace simulated thumbnails ONLY once Phase 1 MVP reaches staging and is clearly labeled "Staging Build Preview".

### Complete Asset & Image Manifest

| Asset ID | Placement / Route | Type & Approved Source | Subject & Art Direction | Desktop Dimensions (Ratio) | Mobile Variant | Format & Max Budget | Alt Text Rule |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AST-01 | Global Header & Footer | Inline Vector SVG (Code) | Brand-agnostic geometric placeholder mark + Truptra wordmark (BrandLogo.tsx) | 160×36px (Vector) | 124×28px | Inline SVG <3KB | "Truptra home" |
| AST-02 | Homepage Hero (/) | Interactive React UI (HeroLiveTableSyncWidget) | Synchronized Table 05 card (Guest Order → KDS Ticket → GST Bill); zero hero image/video blocking LCP | 620×440px (~1.4:1) | 343×380px | Pure Code (0KB img) | Full ARIA labels per interactive tab |
| AST-03 | QR Menu Simulator (/ & /demo) — 8 Dishes | Commercially Licensed Local Photos (Unsplash / Pexels / Foodiesfeed) or labeled sample AI dish set | Warm top-down/45° Indian dishes: Paneer Makhani, Dal Makhani, Garlic Naan, Paneer Tikka, Veg Biryani, Mango Lassi, Masala Chai, Gulab Jamun | 400×300px (4:3, 2x 800×600px) | 160×160px (1:1 crop) | AVIF / WebP <25KB each | "Sample menu dish: Paneer Makhani in serving bowl" |
| AST-04 | /for-restaurants (4 Format Cards) | Commercially Licensed Local Photos (Unsplash / Pexels) | Warm-lit authentic hospitality environments: Casual Dining Hall, Specialty Cafe Counter, Modern Multi-Outlet Bistro, Busy QSR Counter | 800×500px (16:10) | 400×250px | AVIF / WebP <60KB each | "Warmly lit casual dining hall" (descriptive, non-keyword-stuffed) |
| AST-05 | All 8 Simulated Product Screens (/ & /demo & /product) | Interactive React + Tailwind DOM Components | Rendered POS, Floor Map, QR Menu, Dark KDS, Waiter App, Analytics, CRM, Inventory | Responsive (max-w-[820px]) | 100% (360px+) | Pure Code + Lucide SVG | Semantic headings & button labels |
| AST-06 | Social OpenGraph (/opengraph-image.tsx) | Dynamic Next.js ImageResponse (Edge) | Dark charcoal card with Truptra, tagline, and stylized Table/KDS status pills | 1200×630px (1.91:1) | Same | Edge PNG <80KB | Set og:image:alt in Metadata API |
| AST-07 | Favicons & Touch Icons | Static Vector + PNGs | favicon.ico, icon.svg, apple-touch-icon.png (180×180), icon-192.png, icon-512.png | Standard spec | Same | SVG + PNG | N/A |
| AST-08 | Dietary & Functional Icons | lucide-react (1.75px) + Custom FSSAI SVGs | Veg/Non-Veg/Egg/Jain squares, WhatsApp, Printer, Flame, QR, Shield | 16–24px Vector | Same | Tree-shaken SVG | Decorative icons aria-hidden="true" |
