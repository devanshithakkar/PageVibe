import { expect, test } from "@playwright/test";

test("home, search, and mock book detail render", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /featured mock reads/i })).toBeVisible();

  await page.goto("/search?q=Dune");
  await expect(page.getByRole("heading", { name: /discover books/i })).toBeVisible();

  await page.goto("/book/starless-archive");
  await expect(page.getByRole("heading", { name: /starless archive/i }).first()).toBeVisible();
  await expect(page.getByRole("tab", { name: "Vibe" })).toBeVisible();
});
