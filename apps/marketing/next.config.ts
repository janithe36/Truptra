import type { NextConfig } from "next";

const isStaticExport =
  process.env.STATIC_EXPORT === "true" || process.env.GITHUB_PAGES === "true";

const SECURITY_HEADERS = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Emit <meta name="description"> & OG tags inside <head> (not streamed in <body>) for Lighthouse & crawlers
  htmlLimitedBots: /.*/,
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "@radix-ui/react-accordion",
      "@radix-ui/react-dialog",
      "@radix-ui/react-tabs",
      "@radix-ui/react-switch",
    ],
  },
  output: isStaticExport ? "export" : undefined,
  basePath: process.env.GITHUB_PAGES === "true" ? "/Truptra" : undefined,
  trailingSlash: isStaticExport ? true : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: process.env.GITHUB_PAGES === "true" ? "/Truptra" : "",
  },
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: isStaticExport,
  },
  async headers() {
    if (isStaticExport) return [];
    return [
      {
        source: "/(.*)",
        headers: SECURITY_HEADERS,
      },
    ];
  },
};

export default nextConfig;
