import type { Metadata } from "next";
import localFont from "next/font/local";
import config, { demoRobotsMeta, isDemoMode } from "@/config/restaurant-config";
import { DemoRibbon } from "@/components/DemoRibbon";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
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

/** Env-controlled robots directive: noindex/nofollow in demo mode, indexable when NEXT_PUBLIC_DEMO_MODE=false. */
export const metadata: Metadata = {
  title: isDemoMode
    ? `${config.name} — Sample Restaurant Demo Website | Powered by ${config.poweredBy.label}`
    : `${config.name} — ${config.dietaryBadge}`,
  description: isDemoMode
    ? "Fictional Category B sample restaurant storefront demonstrating menus, direct ordering, table bookings, and occasion pages powered by Truptra."
    : config.englishTagline,
  robots: demoRobotsMeta,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const vars = [
    plusJakartaSans.variable,
    plusJakartaSansExt.variable,
    inter.variable,
    interExt.variable,
    jetbrainsMono.variable,
    jetbrainsMonoExt.variable,
  ].join(" ");

  return (
    <html lang="en-IN" className={vars}>
      <body className="min-h-screen flex flex-col bg-[#FFFBF5] text-[#1C1917] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[8px] focus:bg-[#B84214] focus:px-4 focus:py-2.5 focus:text-[14px] focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <DemoRibbon />
        <SiteHeader />
        <main id="main-content" className="flex-1 w-full">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
