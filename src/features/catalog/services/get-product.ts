import { cacheLife, cacheTag } from "next/cache";
import type { Locale } from "@/lib/config/store";
import { magentoFetch } from "@/lib/graphql/server/magento-fetch";
import { ProductByUrlKeyQuery } from "../queries/product-by-url-key";
import type { Product } from "../types";

/**
 * Public catalog data. `locale` is part of the cache key (Store View isolation).
 * Short lifetime because price and stock live on the same entity.
 */
export async function getProduct(
  locale: Locale,
  urlKey: string,
): Promise<Product | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag(`product:${urlKey}`);

  const data = await magentoFetch({
    query: ProductByUrlKeyQuery,
    variables: { urlKey },
    locale,
  });

  return data.products?.items?.[0] ?? null;
}
