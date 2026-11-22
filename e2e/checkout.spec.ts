import { expect, test } from "@playwright/test";
import { findInStockProduct } from "./magento";

/**
 * Guest flow through the real UI and Magento, stopping before "Place order"
 * so no real order is created.
 */
test("guest can add to cart and reach a ready-to-place checkout", async ({ page }) => {
  const product = await findInStockProduct();

  // Wait for hydration: a click before React attaches handlers is lost.
  await page.goto(`/en/product/${product.urlKey}`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Add to cart" }).click();

  // Adding opens the cart drawer with the product in it.
  const drawer = page.getByRole("dialog", { name: "Cart" });
  await expect(drawer).toBeVisible();
  await expect(drawer.getByRole("link", { name: product.name })).toBeVisible();
  await drawer.getByRole("button", { name: "Close" }).click();
  await expect(page.getByRole("button", { name: "Cart, 1 item" })).toBeVisible();

  // The cart page shows the same lines.
  await page.goto("/en/cart", { waitUntil: "networkidle" });
  await expect(page.getByRole("link", { name: product.name })).toBeVisible();
  await page.getByRole("link", { name: "Proceed to checkout" }).click();
  await page.waitForLoadState("networkidle");

  // Validation messages are translated, not Magento's raw text.
  await page.getByRole("button", { name: "Continue to shipping" }).click();
  await expect(page.getByText("This field is required.").first()).toBeVisible();

  await page.getByLabel("Email").fill("e2e@example.com");
  await page.getByLabel("First name").fill("E2E");
  await page.getByLabel("Last name").fill("Tester");
  await page.getByLabel("Phone").fill("01000000000");
  await page.getByLabel("Street address").fill("1 Tahrir Square");
  // Custom address fields of this Magento instance (optional).
  await page.getByLabel("Building").fill("12");
  await page.getByLabel("Landmark").fill("Next to the metro station");
  await page.getByLabel("Country").selectOption("EG");
  await page.getByLabel("Region").selectOption({ label: "Cairo" });
  await page.getByLabel("City").fill("Cairo");
  await page.getByRole("button", { name: "Continue to shipping" }).click();

  // Shipping and payment options come from Magento.
  const shipping = page.getByRole("radio").first();
  await expect(page.getByRole("heading", { name: "Shipping method" })).toBeVisible();
  await shipping.check();
  await expect(page.getByRole("heading", { name: "Payment method" })).toBeVisible();
  await page.getByRole("radio", { name: /Cash On Delivery/i }).check();

  await expect(page.getByRole("button", { name: "Place order" })).toBeEnabled();
});

test("cart and checkout are translated in Arabic", async ({ page }) => {
  await page.goto("/ar/cart");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.getByRole("heading", { name: "السلة" })).toBeVisible();
  await expect(page.getByText("سلتك فارغة.")).toBeVisible();
});

test.describe("locale routing", () => {
  test.use({ locale: "ar-EG" });

  test("redirects / to the browser language and keeps links prefixed", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/ar$/);
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.getByRole("link", { name: "السلة", exact: true })).toHaveAttribute("href", "/ar/cart");
  });
});
