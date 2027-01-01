import { NextResponse, type NextRequest } from "next/server";

const FORM_ROUTES = new Set(["/contact", "/demo"]);

function buildCspHeader(options: { nonce?: string; includeCal: boolean }): string {
  const { nonce, includeCal } = options;
  const scriptSrc = nonce
    ? `'self' 'nonce-${nonce}' 'strict-dynamic' https://challenges.cloudflare.com`
    : `'self' 'unsafe-inline' https://challenges.cloudflare.com`;

  const frameSources = ["'self'", "https://challenges.cloudflare.com"];
  if (includeCal) frameSources.push("https://app.cal.com", "https://cal.com");

  const connectSources = ["'self'", "https://challenges.cloudflare.com"];

  return [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    `frame-src ${frameSources.join(" ")}`,
    `connect-src ${connectSources.join(" ")}`,
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "object-src 'none'",
  ].join("; ");
}

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isFormRoute = FORM_ROUTES.has(pathname);
  const reportOnly = process.env.CSP_REPORT_ONLY === "true";
  const cspHeaderKey = reportOnly
    ? "Content-Security-Policy-Report-Only"
    : "Content-Security-Policy";

  const includeCal = Boolean(
    process.env.NEXT_PUBLIC_CAL_EMBED_URL?.trim().startsWith("https://"),
  );

  let response: NextResponse;
  if (isFormRoute) {
    // Per-request cryptographic nonce + 'strict-dynamic' strictly on dynamic form routes
    const nonce = btoa(crypto.randomUUID());
    const cspValue = buildCspHeader({ nonce, includeCal });
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-nonce", nonce);
    // Forward CSP header on request headers too so Next.js 15 attaches nonce="..." to bootstrap scripts
    requestHeaders.set(cspHeaderKey, cspValue);
    response = NextResponse.next({
      request: { headers: requestHeaders },
    });
    response.headers.set(cspHeaderKey, cspValue);
  } else {
    // Static allowlisted CSP preserving CDN cacheability on marketing routes
    response = NextResponse.next();
    response.headers.set(
      cspHeaderKey,
      buildCspHeader({ includeCal: false }),
    );
  }

  // Non-production builds must never be indexed by search engines
  if (process.env.NEXT_PUBLIC_ENV !== "production") {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Run on HTML pages, excluding static assets, _next internals, and image files.
     */
    "/((?!_next/static|_next/image|favicon.ico|images/|fonts/|.*\\.(?:svg|png|jpg|jpeg|webp|avif|woff2)$).*)",
  ],
};
