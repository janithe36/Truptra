import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/config/site";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import "./globals.css";

const plusJakartaSans = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  weight: "600 800",
  style: "normal",
  display: "swap",
  variable: "--font-plus-jakarta-sans",
});

const plusJakartaSansExt = localFont({
  src: "./fonts/plus-jakarta-sans-latin-ext.woff2",
  weight: "600 800",
  style: "normal",
  display: "swap",
  preload: false,
  variable: "--font-plus-jakarta-sans-ext",
});

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "400 600",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
});

const interExt = localFont({
  src: "./fonts/inter-latin-ext.woff2",
  weight: "400 600",
  style: "normal",
  display: "swap",
  preload: false,
  variable: "--font-inter-ext",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  weight: "500 600",
  style: "normal",
  display: "swap",
  variable: "--font-jetbrains-mono",
});

const jetbrainsMonoExt = localFont({
  src: "./fonts/jetbrains-mono-latin-ext.woff2",
  weight: "500 600",
  style: "normal",
  display: "swap",
  preload: false,
  variable: "--font-jetbrains-mono-ext",
});

export const metadata: Metadata = {
  title: `${siteConfig.brandName} — Calm Operating System for Indian Dine-In Restaurants`,
  description: siteConfig.description,
  ...(process.env.GITHUB_PAGES === "true"
    ? { robots: { index: false, follow: false } }
    : {}),
};

/** Root Server Component layout. NEVER imports motion/react. */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVariables = [
    plusJakartaSans.variable,
    plusJakartaSansExt.variable,
    inter.variable,
    interExt.variable,
    jetbrainsMono.variable,
    jetbrainsMonoExt.variable,
  ].join(" ");

  return (
    <html lang="en-IN" className={fontVariables}>
      <body className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#171717] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[8px] focus:bg-[#C94A16] focus:px-4 focus:py-2.5 focus:text-[14px] focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1 w-full">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
