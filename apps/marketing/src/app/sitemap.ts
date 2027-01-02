import type { MetadataRoute } from "next";
import { getCanonicalSiteOrigin } from "@/components/seo/JsonLd";

const PUBLIC_ROUTES: readonly {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly";
}[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/product", priority: 0.9, changeFrequency: "weekly" },
  { path: "/demo", priority: 0.9, changeFrequency: "weekly" },
  { path: "/pricing", priority: 0.9, changeFrequency: "weekly" },
  { path: "/for-restaurants", priority: 0.8, changeFrequency: "monthly" },
  { path: "/pune", priority: 0.85, changeFrequency: "weekly" },
  { path: "/tools/gst-calculator", priority: 0.85, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "monthly" },
  { path: "/terms", priority: 0.3, changeFrequency: "monthly" },
  { path: "/cookies", priority: 0.3, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getCanonicalSiteOrigin();
  const lastModified = new Date("2027-01-02T00:00:00.000Z");

  return PUBLIC_ROUTES.map((route) => ({
    url: `${origin}${route.path === "/" ? "" : route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
