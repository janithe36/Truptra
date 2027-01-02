import { expect, test } from "@playwright/test";

const ALL_ROUTES = [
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
] as const;

test.describe("Ziyavo Release QA sweep (12 routes, links, assets, headers, tour, sticky bar, reflow)", () => {
  test("All 12 public routes return 200, security headers, 0 errors, zero legacy/bracket text, valid images & internal links", async ({
    page,
    request,
  }) => {
    const seenInternalLinks = new Set<string>();
    test.setTimeout(150_000);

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

      await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll("img"));
        for (const img of imgs) {
          img.loading = "eager";
        }
        const step = 700;
        for (let y = 0; y <= document.body.scrollHeight; y += step) {
          window.scrollTo({ top: y, behavior: "instant" });
          await new Promise((r) => setTimeout(r, 30));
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

      const links = await page.evaluate(() =>
        Array.from(document.querySelectorAll("a[href]"))
          .map((a) => a.getAttribute("href") ?? "")
          .filter((href) => href.startsWith("/") && !href.startsWith("//")),
      );
      for (const href of links) {
        const clean = href.split("#")[0]?.split("?")[0] || "/";
        seenInternalLinks.add(clean);
      }

      const text = await page.locator("body").innerText();
      expect(text.toUpperCase(), `TABLEOS leaked on ${route}`).not.toContain("TABLEOS");
      expect(text.toUpperCase(), `TRUPTRA leaked on ${route}`).not.toContain("TRUPTRA");
      expect(text, `Ziyavo missing on ${route}`).toContain("Ziyavo");
      expect(text, `® leaked on ${route}`).not.toContain("®");
      expect(text, `Raw bracket token leaked on ${route}`).not.toMatch(/\[[A-Z][A-Z0-9_]{3,}\]/);

      expect(consoleErrors, `Console errors on ${route}`).toEqual([]);
      expect(pageErrors, `Page errors on ${route}`).toEqual([]);
      expect(failedRequests, `Failed asset requests on ${route}`).toEqual([]);

      page.off("console", onConsole);
      page.off("pageerror", onPageError);
      page.off("response", onResponse);
    }

    for (const target of seenInternalLinks) {
      const checkRes = await request.get(target);
      expect(checkRes.status(), `Internal link ${target} returned ${checkRes.status()}`).toBe(200);
    }
  });

  test("Guided 4-step tour, GST Calculator tabs, Mobile Sticky Bar (>=44px), KDS >=52px, and 6-breakpoint reflow", async ({
    page,
  }) => {
    test.setTimeout(120_000);

    // 1. Mobile Sticky Bar on / (visible <768px, >=44px targets), hidden on /demo & /contact
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/", { waitUntil: "load" });
    const stickyBar = page.getByTestId("mobile-sticky-bar");
    await expect(stickyBar).toBeVisible();
    const demoLink = stickyBar.getByRole("link", { name: /Try Live Demo/i });
    const demoBox = await demoLink.boundingBox();
    expect(demoBox?.height ?? 0).toBeGreaterThanOrEqual(44);

    // Menu trigger >=44px & hides sticky bar when drawer opens
    const menuTrigger = page.getByRole("button", { name: "Open navigation menu" });
    const menuBox = await menuTrigger.boundingBox();
    expect(menuBox?.height ?? 0).toBeGreaterThanOrEqual(44);
    expect(menuBox?.width ?? 0).toBeGreaterThanOrEqual(44);
    await menuTrigger.click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(stickyBar).toBeHidden();
    await page.keyboard.press("Escape");

    // 2. Guided 4-step Tour + KDS >=52px + sticky bar hidden on /demo
    await page.goto("/demo", { waitUntil: "networkidle" });
    await expect(page.getByTestId("mobile-sticky-bar")).toBeHidden();
    const tourBar = page.getByTestId("guided-tour-bar");
    await expect(tourBar).toBeVisible();
    await expect(page.getByTestId("tour-step-orderNoOnion")).toBeVisible();
    await expect(page.getByTestId("tour-step-kdsReady")).toBeVisible();
    await expect(page.getByTestId("tour-step-waiterWater")).toBeVisible();
    await expect(page.getByTestId("tour-step-posSettle")).toBeVisible();

    await page.getByTestId("sandbox-tab-kds").click();
    const startBtn = page.getByRole("button", { name: "Start Cooking" }).first();
    await expect(startBtn).toBeVisible();
    await page.waitForTimeout(260);
    const kdsBox = await startBtn.boundingBox();
    expect(kdsBox?.height ?? 0, "KDS action button height < 52px").toBeGreaterThanOrEqual(51.9);

    // 3. GST Calculator exact math check (₹1,200 + 5% = ₹1,260.00 -> 2x split ₹630.00)
    await page.goto("/tools/gst-calculator", { waitUntil: "load" });
    await expect(page.locator("body")).toContainText("₹1,260.00");
    await expect(page.locator("body")).toContainText("₹630.00");
    await page.getByRole("tab", { name: /True Annual POS Cost/i }).click();
    await expect(page.locator("body")).toContainText("Deadweight 18% GST");

    // 4. Hidden sticky bar on /contact
    await page.goto("/contact", { waitUntil: "load" });
    await expect(page.getByTestId("mobile-sticky-bar")).toBeHidden();

    // 5. Reflow sweep across 6 breakpoints on core + new routes
    for (const width of [320, 360, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      for (const route of ["/", "/product", "/pricing", "/pune", "/tools/gst-calculator", "/contact", "/demo"]) {
        await page.goto(route, { waitUntil: "load" });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth + 1,
        );
        expect(overflow, `Horizontal overflow on ${route} at ${width}px`).toBe(false);
      }
    }
  });
});
