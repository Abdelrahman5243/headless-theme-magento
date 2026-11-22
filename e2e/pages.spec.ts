import { expect, test } from "@playwright/test";

/** Read-only checks: no accounts or orders are created in Magento. */

test("search returns paginated results and keeps the query", async ({ page }) => {
  await page.goto("/en", { waitUntil: "networkidle" });
  await page.getByRole("searchbox").first().fill("vitamin");
  await page.getByRole("button", { name: "Search" }).first().click();
  await expect(page).toHaveURL(/\/en\/search\?q=vitamin/);
  await expect(page.getByText(/results for “vitamin”/)).toBeVisible();
  await expect(page.getByRole("link", { name: "Next" })).toHaveAttribute("href", /page=2/);
});

test("CMS pages render from Magento and unknown ones are 404", async ({ page }) => {
  const ok = await page.goto("/en/about-us");
  expect(ok?.status()).toBe(200);
  await expect(page.locator("#html-body")).toBeVisible();

  const missing = await page.goto("/en/this-page-does-not-exist");
  expect(missing?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});

test("account requires sign-in and wrong credentials show a translated error", async ({ page }) => {
  await page.goto("/en/account");
  await expect(page).toHaveURL(/\/en\/account\/login$/);

  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByText("This field is required.").first()).toBeVisible();

  // A random address: never locks out a real customer.
  await page.getByLabel("Email").fill(`nobody-${Date.now()}@example.com`);
  await page.getByLabel("Password").fill("wrong-password");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByText("The email or password is incorrect.")).toBeVisible();
});

test("register form shows Magento's password policy in Arabic", async ({ page }) => {
  await page.goto("/ar/account/register");
  await expect(page.getByRole("heading", { name: "إنشاء حساب" })).toBeVisible();
  await expect(page.getByLabel("رقم الموبايل")).toBeVisible();
  await expect(page.getByText(/أحرف على الأقل/)).toBeVisible();
});
