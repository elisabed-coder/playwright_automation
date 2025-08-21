import { test, expect } from "@playwright/test";

test("Selectors Demo", async ({ page }) => {
  await page.goto("https://hitchkick.com/");
  await page.pause();

  await page.locator('[id="email"]').fill("elisabed@hitchkick.com");
  await page.locator('[id="password"]').fill("Password12!");
  await page.locator("text=Sign In").click();
});

//*[@id="root"]/div/div[1]/div/div[2]/div/div[2]/div/div[2]/form/button
