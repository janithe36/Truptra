import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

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

async function expectZeroSeriousOrCritical(
  page: import("@playwright/test").Page,
  label: string,
) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  const severe = results.violations.filter(
    (v) => v.impact === "critical" || v.impact === "serious",
  );

  expect(
    severe,
    `Axe serious/critical violations on ${label}: ${JSON.stringify(
      severe.map((v) => ({
        id: v.id,
        impact: v.impact,
        help: v.help,
        nodes: v.nodes.slice(0, 3).map((n) => ({ target: n.target, summary: n.failureSummary })),
      })),
      null,
      2,
    )}`,
  ).toEqual([]);
}

test.describe("Phase 5: WCAG 2.1/2.2 AA axe-core, keyboard, CSP nonce & reduced-motion", () => {
  test("All 12 public routes have 0 Critical and 0 Serious axe-core violations", async ({
    page,
  }) => {
    test.setTimeout(120_000);
    for (const route of ALL_ROUTES) {
      await page.goto(route, { waitUntil: "networkidle" });
      await expectZeroSeriousOrCritical(page, route);
    }
  });

  test("Enforcing CSP nonce produces 0 CSP console errors on /contact and /demo", async ({
    page,
  }) => {
    const cspErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error" && /content security policy|csp|refused to/i.test(msg.text())) {
        cspErrors.push(msg.text());
      }
    });

    for (const route of ["/contact", "/demo"]) {
      const res = await page.goto(route, { waitUntil: "networkidle" });
      const cspHeader = res?.headers()["content-security-policy"] ?? "";
      expect(cspHeader, `CSP header missing on ${route}`).toContain("'nonce-");
      expect(cspHeader).toContain("'strict-dynamic'");
      await page.waitForTimeout(300);
    }

    expect(cspErrors, `Unexpected CSP errors: ${cspErrors.join("\n")}`).toEqual([]);
  });

  test("Interactive states pass axe-core: Dark KDS, MobileNavDrawer, Thermal Receipt Modal, and /contact validation errors", async ({
    page,
  }) => {
    // 1. Dark KDS tab on /demo
    await page.goto("/demo", { waitUntil: "networkidle" });
    await page.getByTestId("sandbox-tab-kds").click();
    await expect(page.getByText("KDS · ALL STATIONS").or(page.getByTestId("kds-86-garlic-naan"))).toBeVisible();
    await expectZeroSeriousOrCritical(page, "/demo (Dark KDS)");

    // 2. Open 80mm Thermal Receipt Modal
    await page.getByTestId("sandbox-tab-pos").click();
    await page.getByRole("button", { name: /Settle & Preview 80mm Receipt/i }).click();
    await expect(page.getByTestId("thermal-receipt")).toBeVisible();
    await expectZeroSeriousOrCritical(page, "/demo (80mm Thermal Receipt Modal)");
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("thermal-receipt")).toBeHidden();

    // 3. Open MobileNavDrawer at 360px
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });
    const trigger = page.getByRole("button", { name: "Open navigation menu" });
    await trigger.click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expectZeroSeriousOrCritical(page, "/ (MobileNavDrawer 360px)");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(trigger).toBeFocused();

    // 4. /contact inline validation error state (aria-invalid + aria-describedby + role="alert")
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/contact?intent=pilot", { waitUntil: "networkidle" });
    await page.locator('input[name="phone"]').fill("12345");
    await page.getByRole("button", { name: /Submit Founding Pilot Application/i }).click();
    await expect(page.locator('input[name="phone"]')).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator('input[name="phone"]')).toHaveAttribute("aria-describedby", /.+/);
    await expect(page.getByTestId("lead-error-alert")).toBeVisible();
    await expectZeroSeriousOrCritical(page, "/contact (validation error state)");
  });

  test("Keyboard-only journey & reduced-motion rendering", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "networkidle" });

    // Skip to main content link is first Tab stop
    await page.keyboard.press("Tab");
    const focusedText = await page.evaluate(() => document.activeElement?.textContent?.trim() ?? "");
    expect(focusedText).toContain("Skip to main content");

    // Below-fold SectionReveal renders visible immediately under reducedMotion
    const problemsHeading = page.getByRole("heading", { name: /Saturday 8:30 PM/i });
    await problemsHeading.scrollIntoViewIfNeeded();
    await expect(problemsHeading).toBeVisible();

    // Keyboard Enter/Space on FAQ accordion
    const faqTrigger = page.getByRole("button", { name: /Do you integrate with Swiggy/i });
    await faqTrigger.scrollIntoViewIfNeeded();
    await faqTrigger.focus();
    await page.keyboard.press("Enter");
    await expect(faqTrigger).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Space");
    await expect(faqTrigger).toHaveAttribute("aria-expanded", "false");

    // Keyboard ArrowRight / ArrowLeft roving focus on FormatFit tablist
    const formatTab = page.getByRole("tab", { name: "Casual Dining" });
    await formatTab.scrollIntoViewIfNeeded();
    await formatTab.focus();
    await expect(formatTab).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("tab", { name: /Cafes/i })).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("ArrowLeft");
    await expect(formatTab).toHaveAttribute("aria-selected", "true");
  });
});
