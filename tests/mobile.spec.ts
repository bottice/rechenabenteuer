import { expect, test } from "@playwright/test";
import { collectRuntimeErrors } from "./helpers";

test("mobile practice and history have no horizontal overflow", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-chromium", "Mobile-only responsive check");
  const errors = collectRuntimeErrors(page);

  await page.goto("/");
  await expect(page.getByText("Aufgabe 1 von 5", { exact: false })).toBeVisible();
  const practiceDimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  expect(practiceDimensions.scrollWidth).toBe(practiceDimensions.clientWidth);

  await page.getByRole("link", { name: "Verlauf" }).click();
  await expect(page.getByRole("heading", { name: "Deine bisherigen Rechenabenteuer" })).toBeVisible();
  const historyDimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  expect(historyDimensions.scrollWidth).toBe(historyDimensions.clientWidth);

  await page.getByRole("link", { name: "Aufgabenbank" }).click();
  await expect(page.getByRole("heading", { name: "Wähle dein nächstes Rechenabenteuer" })).toBeVisible();
  const libraryDimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  expect(libraryDimensions.scrollWidth).toBe(libraryDimensions.clientWidth);

  await page.goto("/rewards");
  await expect(page.locator(".sticker-card")).toHaveCount(15);
  const rewardDimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  expect(rewardDimensions.scrollWidth).toBe(rewardDimensions.clientWidth);
  expect(errors).toEqual([]);
});
