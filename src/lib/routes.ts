/**
 * The only place storefront paths are built. Paths are locale-less: next-intl's
 * Link/router (src/i18n/navigation) add the locale prefix; for absolute
 * per-locale paths (hreflang, canonical) use `getPathname({ locale, href })`.
 */
export const routes = {
  home: () => "/",
  cart: () => "/cart",
  checkout: () => "/checkout",
  checkoutSuccess: (orderNumber: string) =>
    `/checkout/success?order=${encodeURIComponent(orderNumber)}`,
  account: () => "/account",
  signIn: () => "/account/login",
  register: () => "/account/register",
  forgotPassword: () => "/account/forgot-password",
  resetPassword: () => "/account/reset-password",
  accountEdit: () => "/account/edit",
  order: (number: string) => `/account/orders/${encodeURIComponent(number)}`,
  wishlist: () => "/account/wishlist",
  addresses: () => "/account/addresses",
  search: (query?: string, page = 1) => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (page > 1) params.set("page", String(page));
    const qs = params.toString();
    return `/search${qs ? `?${qs}` : ""}`;
  },
  /** Magento CMS page by identifier (e.g. "about-us"). */
  cms: (identifier: string) => `/${identifier}`,
  product: (urlKey: string) => `/product/${urlKey}`,
  category: (urlPath: string, page = 1) =>
    `/category/${urlPath}${page > 1 ? `?page=${page}` : ""}`,
};

/** Builds `alternates.languages` for metadata from per-locale paths. */
export function toLanguageAlternates(
  paths: Partial<Record<string, string>>,
): Record<string, string> {
  return Object.fromEntries(
    Object.entries(paths).filter((entry): entry is [string, string] =>
      Boolean(entry[1]),
    ),
  );
}
