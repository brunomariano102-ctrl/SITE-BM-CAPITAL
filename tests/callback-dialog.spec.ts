import { expect, test } from "@playwright/test";

test("checklist pausado: home sem chamada, popup ou iframe de captação", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("dialog", { name: "Checklist gratuito da BM Capital" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Quero meu checklist" })).toHaveCount(0);
  await expect(page.locator('iframe[src*="1FAIpQLSeBWMiKoO"]')).toHaveCount(0);
  await expect(page.locator('a[href*="1FAIpQLSeBWMiKoO"]')).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole("button", { name: "Quero meu checklist" })).toHaveCount(0);
});
