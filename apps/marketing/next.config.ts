import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: isGithubPages ? "export" : undefined,
  basePath: isGithubPages ? "/Truptra" : undefined,
  trailingSlash: isGithubPages ? true : undefined,
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: isGithubPages,
  },
};

export default nextConfig;
