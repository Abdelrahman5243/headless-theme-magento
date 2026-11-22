import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { magentoFetch } from "@/lib/graphql/server/magento-fetch";
import type { Locale } from "@/lib/store";
import { WishlistConfigQuery } from "../queries/wishlist";

/** Wishlist UI is shown only when the feature is enabled in Magento. */
export async function isWishlistEnabled(locale: Locale): Promise<boolean> {
  "use cache";
  cacheLife("hours");
  cacheTag("wishlist-config");

  const data = await magentoFetch({ query: WishlistConfigQuery, locale });
  return data.storeConfig?.magento_wishlist_general_is_enabled === "1";
}
