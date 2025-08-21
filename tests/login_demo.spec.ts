import { test, expect } from "@playwright/test";

test("Test login and logout", async ({ page }) => {
  await page.goto("https://hitchkick.com/");
  await page.pause();

  await page
    .getByRole("textbox", { name: "Email Address *" })
    .fill("elisabed@hitchkick.com");
  await page
    .getByRole("textbox", { name: "Email Address *" })
    .fill("Password12!");
  await page.getByRole("button", { name: "Sign In" }).click();
  await page
    .locator("div")
    .filter({ hasText: /^POWERED BY$/ })
    .nth(2)
    .click();

  await page.locator("button").nth(3).click();
});
