import { defineRouting } from "next-intl/routing";

/**
 * URL locales = languages that ship translation files (src/messages/<locale>).
 * Each must also exist as a Store View in Magento; otherwise the route 404s.
 * Store codes, labels, direction and formatting come from Magento at runtime.
 */
export const routing = defineRouting({
  locales: ["en", "ar"],
  defaultLocale: "en",
  // Every URL carries its locale: one canonical URL per language (SEO).
  localePrefix: "always",
  // "/" and unprefixed paths redirect by NEXT_LOCALE cookie, then Accept-Language.
  localeDetection: true,
  // Pages emit their own hreflang links (resolved per Store View by sku/uid);
  // next-intl's prefix-swapped Link headers would be wrong for differing URL keys.
  alternateLinks: false,
});
