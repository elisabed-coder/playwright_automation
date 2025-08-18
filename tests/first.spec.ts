import { test, expect } from "@playwright/test";

test("first test - Google homepage", async ({ page }) => {
  await page.goto("https://google.com");
  await expect(page).toHaveURL(/google/);
  await expect(page).toHaveTitle(/Google/);
});
