export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface FooterColumn {
  heading: string;
  links: NavItem[];
}

/** Strictly 5 high-intent center links (no dead Sign In link). */
export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: "Product", href: "/product" },
  { label: "Interactive Demo", href: "/demo" },
  { label: "For Restaurants", href: "/for-restaurants" },
  { label: "Pricing", href: "/pricing" },
  { label: "Roadmap", href: "/about#roadmap" },
] as const;

export const MOBILE_NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Product (7 Surfaces)", href: "/product" },
  { label: "Interactive Demo", href: "/demo" },
  { label: "For Restaurants", href: "/for-restaurants" },
  { label: "Pune Founding Pilot", href: "/pune" },
  { label: "GST & POS Calculator", href: "/tools/gst-calculator" },
  { label: "Pricing & GST", href: "/pricing" },
  { label: "About & Roadmap", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    heading: "Product",
    links: [
      { label: "7 Dedicated Surfaces", href: "/product" },
      { label: "Interactive 8-Module Demo", href: "/demo" },
      { label: "Pricing & 18% GST", href: "/pricing" },
      { label: "Public Roadmap", href: "/about#roadmap" },
    ],
  },
  {
    heading: "Built For",
    links: [
      { label: "Pune Founding Pilot", href: "/pune" },
      { label: "Casual Dining", href: "/for-restaurants#casual-dining" },
      { label: "Cafes & Bakeries", href: "/for-restaurants#cafes" },
      { label: "2–10 Outlet Brands", href: "/for-restaurants#multi-outlet" },
    ],
  },
  {
    heading: "Free Tools",
    links: [
      { label: "GST & POS Cost Calculator", href: "/tools/gst-calculator" },
      { label: "Interactive Table 05 Demo", href: "/demo" },
      { label: "Apply for Founding Pilot", href: "/contact?intent=pilot" },
      { label: "Book 15-Min Walkthrough", href: "/contact?intent=demo" },
    ],
  },
  {
    heading: "Company & Legal",
    links: [
      { label: "About Ziyavo", href: "/about" },
      { label: "Privacy Policy (Draft)", href: "/privacy" },
      { label: "Terms of Service (Draft)", href: "/terms" },
      { label: "Cookie Policy (Draft)", href: "/cookies" },
    ],
  },
] as const;
