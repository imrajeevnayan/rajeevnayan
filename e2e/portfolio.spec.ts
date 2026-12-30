import { expect, test } from "@playwright/test";

test("renders the portfolio hero and assistant entry points", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: /Engineering scalable systems/ }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Open AI Chat" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Ask Rajeev AI a custom question" }),
  ).toBeVisible();
});

test("keeps the layout inside a mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const documentWidth = await page.locator("body").evaluate((body) =>
    Math.max(body.scrollWidth, document.documentElement.scrollWidth),
  );

  expect(documentWidth).toBeLessThanOrEqual(390);
});
