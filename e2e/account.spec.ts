import { expect, test } from "@playwright/test";
import { findInStockProduct } from "./magento";

/** Read-only: no accounts, emails to real people, or orders are created. */

test("private account pages redirect to sign-in when signed out", async ({ page }) => {
  for (const path of [
    "/en/account/edit",
    "/en/account/addresses",
    "/en/account/wishlist",
    "/en/account/orders/000000001",
  ]) {
    await page.goto(path);
    await expect(page).toHaveURL(/\/en\/account\/login$/);
  }
});

test("forgot password never reveals whether an account exists", async ({ page }) => {
  await page.goto("/en/account/forgot-password", { waitUntil: "networkidle" });
  await page.getByLabel("Email").fill(`nobody-${Date.now()}@example.com`);
  await page.getByRole("button", { name: "Send reset link" }).click();
  await expect(page.getByText(/If an account exists for this email/)).toBeVisible();
});

test("reset link without a token asks for a new link", async ({ page }) => {
  await page.goto("/ar/account/reset-password");
  await expect(page.getByText("رابط إعادة التعيين غير مكتمل. يُرجى طلب رابط جديد.")).toBeVisible();
});

test("wishlist button invites signed-out visitors to sign in", async ({ page }) => {
  const product = await findInStockProduct();
  await page.goto(`/en/product/${product.urlKey}`);
  await expect(page.getByRole("link", { name: "Sign in to save to your wishlist" })).toBeVisible();
});
