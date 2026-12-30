import type { NextConfig } from "next";

const isStaticDemo = process.env.STATIC_DEMO === "true";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: isStaticDemo ? "export" : undefined,
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: isStaticDemo,
  },
};

export default nextConfig;
