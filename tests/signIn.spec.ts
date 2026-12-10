import { test, expect } from "@playwright/test";

test("Login page is visible", async ({ page }) => {
  await page.goto("https://notmb.github.io/MathTestReact/account/login");
  await expect(
    page.getByRole("heading", { name: "Вхід до кабінету", level: 1 }),
  ).toBeVisible();
});

test("User can enter email", async ({ page }) => {
  await page.goto("https://notmb.github.io/MathTestReact/account/login");
  await expect(page.getByRole("textbox", { name: "Email" })).toBeVisible();
  await page.getByRole("textbox", { name: "Email" }).fill("user@example.com");
  await expect(page.getByRole("textbox", { name: "Email" })).toHaveValue(
    "user@example.com",
  );
});
