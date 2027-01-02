#!/usr/bin/env node
/**
 * Zero-dependency Node 22 live production/staging smoke test for Ziyavo (@truptra/marketing).
 *
 * Usage:
 *   node apps/marketing/scripts/verify-live.mjs https://your-site.vercel.app
 *   node apps/marketing/scripts/verify-live.mjs http://127.0.0.1:3000
 */

const rawBase = process.argv[2] ?? "https://ziyavo.vercel.app";
const baseUrl = rawBase.replace(/\/+$/, "");

const PUBLIC_ROUTES = [
  "/",
  "/product",
  "/demo",
  "/pricing",
  "/for-restaurants",
  "/pune",
  "/tools/gst-calculator",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/cookies",
];

const REQUIRED_HEADERS = [
  { key: "strict-transport-security", label: "HSTS", match: /max-age=/i },
  { key: "x-content-type-options", label: "X-Content-Type-Options", match: /nosniff/i },
  { key: "x-frame-options", label: "X-Frame-Options", match: /deny/i },
  { key: "referrer-policy", label: "Referrer-Policy", match: /.+/ },
  {
    key: "content-security-policy",
    label: "Content-Security-Policy (or Report-Only)",
    match: /.+/,
    altKey: "content-security-policy-report-only",
  },
];

let failures = 0;
const fail = (msg) => {
  failures++;
  console.error(`  [FAIL] ${msg}`);
};
const pass = (msg) => console.log(`  [PASS] ${msg}`);
const warn = (msg) => console.warn(`  [WARN] ${msg}`);

async function checkRoute(path) {
  const url = `${baseUrl}${path}`;
  const res = await fetch(url, { redirect: "manual" });
  if (res.status === 401 || res.status === 403) {
    fail(
      `${path} -> HTTP ${res.status} (Vercel Deployment Protection login wall detected! Disable preview auth or configure bypass secret.)`,
    );
    return null;
  }
  if (res.status !== 200) {
    fail(`${path} -> expected 200 OK, got HTTP ${res.status}`);
    return null;
  }
  pass(`${path} -> HTTP 200 OK`);
  return res;
}

async function main() {
  console.log(`\nZiyavo Live Smoke Test -> ${baseUrl}\n`);

  // 1. All 12 public routes
  console.log("1. Public Routes (12)");
  let homeRes = null;
  for (const route of PUBLIC_ROUTES) {
    const res = await checkRoute(route);
    if (route === "/") homeRes = res;
  }

  // 2. Security headers on /
  console.log("\n2. Security Headers (/)");
  if (homeRes) {
    for (const h of REQUIRED_HEADERS) {
      const value =
        homeRes.headers.get(h.key) || (h.altKey ? homeRes.headers.get(h.altKey) : null);
      if (!value || !h.match.test(value)) {
        fail(`Missing or invalid ${h.label} header (got: ${value ?? "none"})`);
      } else {
        const sourceKey = homeRes.headers.get(h.key) ? h.key : h.altKey;
        pass(`${sourceKey}: ${value.slice(0, 96)}${value.length > 96 ? "…" : ""}`);
      }
    }
    const xRobots = homeRes.headers.get("x-robots-tag");
    if (xRobots) {
      warn(
        `X-Robots-Tag present: "${xRobots}" (expected on staging; remove via NEXT_PUBLIC_ENV=production before public launch)`,
      );
    } else {
      pass("X-Robots-Tag absent (crawlable production posture)");
    }
  } else {
    fail("Skipped header checks because / did not return 200 OK.");
  }

  // 3. SEO & Social endpoints
  console.log("\n3. SEO & OG Endpoints");
  const robotsRes = await fetch(`${baseUrl}/robots.txt`);
  if (robotsRes.status === 200) {
    const body = await robotsRes.text();
    pass(`/robots.txt -> 200 OK (${body.trim().replace(/\s+/g, " | ").slice(0, 120)})`);
  } else {
    fail(`/robots.txt -> expected 200, got HTTP ${robotsRes.status}`);
  }

  const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
  if (sitemapRes.status === 200) {
    const xml = await sitemapRes.text();
    const urlMatches = xml.match(/<loc>/g) ?? [];
    if (/example\.invalid/i.test(xml)) {
      fail("/sitemap.xml contains example.invalid placeholder URLs — set NEXT_PUBLIC_SITE_URL!");
    } else if (!xml.includes("<urlset")) {
      fail("/sitemap.xml did not return valid XML <urlset>");
    } else if (urlMatches.length !== PUBLIC_ROUTES.length) {
      fail(`/sitemap.xml expected ${PUBLIC_ROUTES.length} URLs, found ${urlMatches.length}`);
    } else {
      pass(`/sitemap.xml -> 200 OK (${urlMatches.length} valid URLs, zero example.invalid)`);
    }
  } else {
    fail(`/sitemap.xml -> expected 200, got HTTP ${sitemapRes.status}`);
  }

  const ogRes = await fetch(`${baseUrl}/opengraph-image`);
  const ogType = ogRes.headers.get("content-type") ?? "";
  if (ogRes.status === 200 && ogType.toLowerCase().includes("image/png")) {
    pass(`/opengraph-image -> 200 OK (${ogType})`);
  } else {
    fail(`/opengraph-image -> expected 200 image/png, got HTTP ${ogRes.status} (${ogType || "no content-type"})`);
  }

  // 4. Live server API probe (must reject empty payload with 400, proving serverless runtime is active)
  console.log("\n4. Lead API Server Route (/api/leads)");
  const apiRes = await fetch(`${baseUrl}/api/leads`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({}),
  });
  if (apiRes.status === 400) {
    pass("POST /api/leads {} -> HTTP 400 Validation Error (real server route active)");
  } else if (apiRes.status === 404 || apiRes.status === 405) {
    fail(`POST /api/leads {} -> HTTP ${apiRes.status} (static export or missing route!)`);
  } else if (apiRes.status === 401 || apiRes.status === 403) {
    fail(`POST /api/leads {} -> HTTP ${apiRes.status} (Vercel Deployment Protection or Turnstile fired before schema validation)`);
  } else {
    fail(`POST /api/leads {} -> expected HTTP 400, got HTTP ${apiRes.status}`);
  }

  console.log("\n────────────────────────────────────────────");
  if (failures > 0) {
    console.error(`RESULT: FAILED (${failures} check${failures === 1 ? "" : "s"} failed)`);
    process.exit(1);
  }
  console.log("RESULT: ALL CHECKS PASSED");
}

main().catch((err) => {
  console.error(`\n[FATAL] Network/runtime error probing ${baseUrl}:`, err?.message ?? err);
  process.exit(1);
});
