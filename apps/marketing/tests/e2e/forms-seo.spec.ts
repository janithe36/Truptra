import { expect, test } from "@playwright/test";

test.describe("Phase 4: Forms, SEO, JSON-LD, and security headers", () => {
  test("Contact form validates Indian mobile & DPDP consent, guards double submit, and shows retry banner on 500", async ({
    page,
  }) => {
    await page.goto("/contact?intent=pilot");

    // Verify no raw placeholder tokens leak on /contact
    const bodyText = await page.locator("body").innerText();
    expect(bodyText).not.toContain("[WHATSAPP_E164]");
    expect(bodyText).not.toContain("[CONTACT_EMAIL]");
    expect(bodyText).not.toContain("[SUPPORT_EMAIL]");

    // Verify accessible spacing between Ziyavo and Early Access
    const headerText = await page.locator("header").innerText();
    expect(headerText).not.toContain("ZiyavoEarly Access");

    // Trigger inline Zod validation errors
    await page.locator('input[name="fullName"]').fill("Rohan Deshmukh");
    await page.locator('input[name="restaurantName"]').fill("Spice Route");
    await page.locator('input[name="phone"]').fill("12345");
    await page.locator('input[name="email"]').fill("rohan@spiceroute.example");
    await page.locator('input[name="city"]').fill("Pune");
    await page.getByRole("button", { name: /Submit Founding Pilot Application/i }).click();

    await expect(page.getByText(/valid 10-digit Indian mobile/i)).toBeVisible();
    await expect(page.getByText(/confirm consent/i)).toBeVisible();

    // Fix validation, intercept /api/leads with delayed 500 to test double-submit lock + Retry UI
    let requestCount = 0;
    await page.route("**/api/leads", async (route) => {
      requestCount += 1;
      await new Promise((r) => setTimeout(r, 250));
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({
          ok: false,
          error: "Simulated upstream outage. Please retry.",
        }),
      });
    });

    await page.locator('input[name="phone"]').fill("9876543210");
    await page.locator('input[type="checkbox"]').check();

    const submitBtn = page.getByRole("button", { name: /Submit Founding Pilot Application/i });
    await submitBtn.click();
    await expect(page.getByRole("button", { name: /Sending securely/i })).toBeDisabled();

    // Honest role="alert" + Retry button
    const alert = page.getByTestId("lead-error-alert");
    await expect(alert).toBeVisible();
    await expect(alert).toContainText("Simulated upstream outage");
    expect(requestCount).toBe(1);

    await page.getByRole("button", { name: /Retry Submission/i }).click();
    await expect(alert).toBeVisible();
    expect(requestCount).toBe(2);
  });

  test("Valid JSON-LD schemas (no AggregateRating), robots.txt, sitemap.xml, clean /product copy, and security headers", async ({
    page,
    request,
  }) => {
    // Homepage JSON-LD + security headers
    const homeRes = await page.goto("/");
    expect(homeRes?.headers()["x-content-type-options"]).toBe("nosniff");
    expect(homeRes?.headers()["x-frame-options"]).toBe("DENY");
    expect(homeRes?.headers()["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(homeRes?.headers()["strict-transport-security"]).toContain("max-age=63072000");

    const homeScripts = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    const homeTypes = homeScripts.map((raw) => (JSON.parse(raw) as { "@type": string })["@type"]);
    expect(homeTypes).toContain("Organization");
    expect(homeTypes).toContain("WebSite");
    expect(homeTypes).toContain("SoftwareApplication");
    expect(homeTypes).toContain("FAQPage");
    expect(homeScripts.join(" ")).not.toContain("AggregateRating");
    expect(homeScripts.join(" ")).not.toContain('"@type":"Review"');

    // Pricing JSON-LD
    await page.goto("/pricing");
    const pricingScripts = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    const pricingTypes = pricingScripts.map((raw) => (JSON.parse(raw) as { "@type": string })["@type"]);
    expect(pricingTypes).toContain("FAQPage");
    expect(pricingTypes).toContain("BreadcrumbList");

    // Product page zero stale Phase 3 copy
    await page.goto("/product");
    const productText = await page.locator("body").innerText();
    expect(productText).not.toMatch(/mounts in Phase 3/i);
    expect(productText).toContain("Try this surface live inside the Interactive Demo");

    // robots.txt & sitemap.xml
    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.ok()).toBe(true);
    const robotsBody = await robotsRes.text();
    expect(robotsBody).toMatch(/Disallow:\s*\//i);

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.ok()).toBe(true);
    const sitemapBody = await sitemapRes.text();
    for (const route of ["/product", "/demo", "/pricing", "/for-restaurants", "/pune", "/tools/gst-calculator", "/about", "/contact", "/privacy", "/terms", "/cookies"]) {
      expect(sitemapBody).toContain(route);
    }
  });
});
