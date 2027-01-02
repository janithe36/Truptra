import { expect, test } from "@playwright/test";

test.describe("Phase 3: Cross-synchronized 8-module sandbox", () => {
  test("QR custom order syncs to KDS & Floor Map, KDS Ready updates QR & Waiter, 86 disables QR", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.goto("/demo");
    await expect(page.getByText(/Interactive Simulation · Sample Data/i).first()).toBeVisible();

    // 1. Place custom order on Table 05 inside QR Ordering
    await page.getByTestId("sandbox-tab-qr").click();
    await page.getByTestId("qr-dish-paneer-makhani").getByRole("button", { name: "Add" }).click();
    await page.getByRole("button", { name: "No Onion (₹0)" }).click();
    await page.getByRole("button", { name: /Extra Butter/i }).click();
    await page.getByRole("button", { name: /Place Order/i }).click();

    await expect(page.getByTestId("qr-order-tracker")).toContainText("ORD-216");
    await expect(page.getByTestId("qr-order-tracker")).toContainText("Paneer Makhani");
    await expect(page.getByTestId("tour-step-orderNoOnion")).toHaveAttribute("aria-pressed", "true");

    // Verify Floor Map reflects active cooking state for T5
    await page.getByTestId("sandbox-tab-floor").click();
    await expect(page.getByTestId("floor-table-T5")).toContainText("COOKING");

    // 2. Open KDS, verify new Paneer Makhani ticket is present, advance Start Cooking -> Mark Ready
    await page.getByTestId("sandbox-tab-kds").click();
    await expect(page.getByText("NO ONION").first()).toBeVisible();
    await expect(page.getByText("EXTRA BUTTER").first()).toBeVisible();

    const startBtn = page.getByRole("button", { name: "Start Cooking" }).first();
    await startBtn.click();
    await page.getByRole("button", { name: "Mark Ready" }).first().click();
    await expect(page.getByTestId("tour-step-kdsReady")).toHaveAttribute("aria-pressed", "true");

    // Verify QR Tracker reflects READY and Waiter App receives pickup alert
    await page.getByTestId("sandbox-tab-qr").click();
    await page.getByRole("button", { name: /Track Order/i }).click();
    await expect(page.getByTestId("qr-order-tracker")).toContainText("READY");

    await page.getByTestId("sandbox-tab-waiter").click();
    await expect(page.getByTestId("waiter-alerts-strip")).toContainText("Ready for Pickup");

    // 3. Toggle 86 Sold Out on Garlic Naan in KDS -> disabled in QR Menu
    await page.getByTestId("sandbox-tab-kds").click();
    await page.getByTestId("kds-86-garlic-naan").click();
    await expect(page.getByTestId("kds-86-garlic-naan")).toContainText("86 SOLD OUT");

    await page.getByTestId("sandbox-tab-qr").click();
    await page.getByRole("button", { name: /Browse Menu/i }).click();
    const naanBtn = page.getByTestId("qr-dish-garlic-naan").getByRole("button", { name: "Sold Out" });
    await expect(naanBtn).toBeDisabled();

    // Reset Demo restores clean seed & resets guided tour progress
    await page.getByRole("button", { name: "Reset Demo" }).first().click();
    await expect(page.getByTestId("qr-dish-garlic-naan").getByRole("button", { name: "Add" })).toBeEnabled();
    await expect(page.getByTestId("tour-step-orderNoOnion")).toHaveAttribute("aria-pressed", "false");

    expect(errors).toEqual([]);
  });

  test("POS settles Table 05 ₹1,260.00 (₹30 CGST + ₹30 SGST), Analytics increments live, Reset restores seed", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/demo");

    // Check seed Analytics values first
    await page.getByTestId("sandbox-tab-analytics").click();
    await expect(page.getByTestId("analytics-orders-today")).toHaveText("46");
    await expect(page.getByTestId("analytics-net-sales")).toHaveText("₹48,520");

    // Settle Table 05 on POS (default T5, standalone 5% GST, equal 2-way split)
    await page.getByTestId("sandbox-tab-pos").click();
    await expect(page.getByTestId("pos-grand-total")).toHaveText("₹1,260.00");
    await page.getByRole("button", { name: /Settle & Preview 80mm Receipt/i }).click();

    const receipt = page.getByTestId("thermal-receipt");
    await expect(receipt).toBeVisible();
    await expect(receipt).toContainText("INV-2627-000214");
    await expect(receipt).toContainText("₹30.00");
    await expect(receipt).toContainText("₹1,260.00");
    await page.getByRole("button", { name: "Close dialog" }).click();

    // Verify Analytics updated live (+1 order, +₹1,200 ex-GST net sales) & POS tour step checked
    await expect(page.getByTestId("tour-step-posSettle")).toHaveAttribute("aria-pressed", "true");
    await page.getByTestId("sandbox-tab-analytics").click();
    await expect(page.getByTestId("analytics-orders-today")).toHaveText("47");
    await expect(page.getByTestId("analytics-net-sales")).toHaveText("₹49,720");

    // Reset Demo restores exact seed
    await page.getByRole("button", { name: "Reset Demo" }).first().click();
    await expect(page.getByTestId("analytics-orders-today")).toHaveText("46");
    await expect(page.getByTestId("analytics-net-sales")).toHaveText("₹48,520");

    expect(errors).toEqual([]);
  });

  test("Homepage Hero widget switches steps & pages have zero horizontal overflow across 6 viewports", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("tab", { name: /Kitchen Stations Fire/i }).click();
    await expect(page.getByText("DARK-MODE KDS · ORD-214")).toBeVisible();
    await page.getByRole("tab", { name: /Split UPI \+ GST Bill/i }).click();
    await expect(page.getByText("INV-2627-000214 · STANDALONE 5% GST")).toBeVisible();

    const bodyText = await page.locator("body").innerText();
    expect(bodyText.toUpperCase()).not.toContain("TABLEOS");
    expect(bodyText).not.toContain("®");

    const widths = [320, 360, 390, 768, 1024, 1440];
    for (const w of widths) {
      await page.setViewportSize({ width: w, height: 800 });
      for (const route of ["/", "/demo"]) {
        await page.goto(route);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth + 1,
        );
        expect(overflow, `Horizontal overflow on ${route} at ${w}px`).toBe(false);
      }
    }
  });
});
