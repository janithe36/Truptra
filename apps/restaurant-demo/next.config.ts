import type { NextConfig } from "next";

const isStaticDemo = process.env.STATIC_DEMO === "true";
const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: isStaticDemo ? "export" : undefined,
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: isStaticDemo,
  },
  async headers() {
    if (isStaticDemo) return [];
    const baseHeaders = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    ];
    if (isDemoMode) {
      baseHeaders.push({ key: "X-Robots-Tag", value: "noindex, nofollow" });
    }
    return [
      {
        source: "/(.*)",
        headers: baseHeaders,
      },
    ];
  },
};

export default nextConfig;
