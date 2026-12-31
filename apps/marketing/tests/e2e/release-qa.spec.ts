import { expect, test } from "@playwright/test";

const ALL_ROUTES = [
  "/",
  "/product",
  "/demo",
  "/pricing",
  "/for-restaurants",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/cookies",
] as const;

test.describe("Phase 6: Release QA sweep (links, assets, headers, touch targets, reflow)", () => {
  test("All 10 public routes return 200, security headers, 0 errors, 0 broken assets, valid images & internal links", async ({
    page,
    request,
  }) => {
    const seenInternalLinks = new Set<string>();

    for (const route of ALL_ROUTES) {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];
      const failedRequests: string[] = [];

      const onConsole = (msg: import("@playwright/test").ConsoleMessage) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      };
      const onPageError = (err: Error) => pageErrors.push(err.message);
      const onResponse = (res: import("@playwright/test").Response) => {
        if (res.status() >= 400 && !res.url().includes("/api/leads")) {
          failedRequests.push(`${res.status()} ${res.url()}`);
        }
      };

      page.on("console", onConsole);
      page.on("pageerror", onPageError);
      page.on("response", onResponse);

      const res = await page.goto(route, { waitUntil: "networkidle" });
      expect(res?.status(), `HTTP status on ${route}`).toBe(200);

      const headers = res?.headers() ?? {};
      expect(headers["x-robots-tag"], `X-Robots-Tag on ${route}`).toContain("noindex");
      expect(headers["strict-transport-security"]).toContain("max-age=63072000");
      expect(headers["x-content-type-options"]).toBe("nosniff");
      expect(headers["x-frame-options"]).toBe("DENY");
      expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");

      test.setTimeout(120_000);
      // Step-scroll instantaneously (html has scroll-behavior: smooth) so lazy images actually load
      await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll("img"));
        for (const img of imgs) {
          img.loading = "eager";
        }
        const step = 700;
        for (let y = 0; y <= document.body.scrollHeight; y += step) {
          window.scrollTo({ top: y, behavior: "instant" });
          await new Promise((r) => setTimeout(r, 40));
        }
        window.scrollTo({ top: 0, behavior: "instant" });
        await Promise.all(
          imgs.map((img) => {
            if (img.complete && img.naturalWidth > 0) return Promise.resolve();
            return new Promise<void>((resolve) => {
              const done = () => resolve();
              img.addEventListener("load", done, { once: true });
              img.addEventListener("error", done, { once: true });
              setTimeout(done, 8000);
            });
          }),
        );
      });

      // Verify all images loaded with non-empty alt (unless decorative aria-hidden)
      const badImages = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll("img"));
        return imgs
          .filter((img) => {
            const decorative = img.getAttribute("aria-hidden") === "true";
            const alt = img.getAttribute("alt");
            return img.naturalWidth === 0 || (!decorative && (alt === null || alt.trim() === ""));
          })
          .map((img) => ({ src: img.src, width: img.naturalWidth, alt: img.getAttribute("alt") }));
      });
      expect(badImages, `Broken or missing-alt images on ${route}`).toEqual([]);

      // Collect internal links
      const links = await page.evaluate(() =>
        Array.from(document.querySelectorAll("a[href]"))
          .map((a) => a.getAttribute("href") ?? "")
          .filter((href) => href.startsWith("/") && !href.startsWith("//")),
      );
      for (const href of links) {
        const clean = href.split("#")[0]?.split("?")[0] || "/";
        seenInternalLinks.add(clean);
      }

      // Raw contact placeholder check on non-legal marketing routes
      // (Draft legal policies intentionally keep legal-counsel placeholders.)
      const text = await page.locator("body").innerText();
      expect(text.toUpperCase()).not.toContain("TABLEOS");
      expect(text).not.toContain("®");
      if (!["/privacy", "/terms", "/cookies"].includes(route)) {
        expect(text).not.toContain("[WHATSAPP_E164]");
        expect(text).not.toContain("[CONTACT_EMAIL]");
        expect(text).not.toContain("[SUPPORT_EMAIL]");
      }

      expect(consoleErrors, `Console errors on ${route}`).toEqual([]);
      expect(pageErrors, `Page errors on ${route}`).toEqual([]);
      expect(failedRequests, `Failed asset requests on ${route}`).toEqual([]);

      page.off("console", onConsole);
      page.off("pageerror", onPageError);
      page.off("response", onResponse);
    }

    // Verify every collected internal link resolves cleanly
    for (const target of seenInternalLinks) {
      const checkRes = await request.get(target);
      expect(checkRes.status(), `Internal link ${target} returned ${checkRes.status()}`).toBe(200);
    }
  });

  test("Mobile 360px touch targets (>=44px nav/CTA, >=52px KDS actions) & 6-breakpoint reflow", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/", { waitUntil: "load" });

    const menuTrigger = page.getByRole("button", { name: "Open navigation menu" });
    const menuBox = await menuTrigger.boundingBox();
    expect(menuBox?.height ?? 0).toBeGreaterThanOrEqual(44);
    expect(menuBox?.width ?? 0).toBeGreaterThanOrEqual(44);

    // KDS action buttons at 360px must be >=52px tall
    await page.goto("/demo", { waitUntil: "networkidle" });
    await page.getByTestId("sandbox-tab-kds").click();
    const startBtn = page.getByRole("button", { name: "Start Cooking" }).first();
    await expect(startBtn).toBeVisible();
    await page.waitForTimeout(260); // wait for 180ms scale pop animation to settle at 1.0
    const kdsBox = await startBtn.boundingBox();
    expect(kdsBox?.height ?? 0, "KDS action button height < 52px").toBeGreaterThanOrEqual(51.9);

    // Reflow sweep across 6 breakpoints on core routes
    for (const width of [320, 360, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      for (const route of ["/", "/product", "/pricing", "/contact", "/demo"]) {
        await page.goto(route, { waitUntil: "load" });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth + 1,
        );
        expect(overflow, `Horizontal overflow on ${route} at ${width}px`).toBe(false);
      }
    }
  });
});
