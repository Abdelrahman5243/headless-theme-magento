import { cacheLife, cacheTag } from "next/cache";
import type { Locale } from "@/lib/config/store";
import { magentoFetch } from "@/lib/graphql/server/magento-fetch";
import { ProductUrlKeysQuery } from "../queries/product-url-keys";

/** URL keys to prerender at build time. Others render on first request. */
export async function getProductUrlKeys(
  locale: Locale,
  limit = 50,
): Promise<string[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("product-url-keys");

  const data = await magentoFetch({
    query: ProductUrlKeysQuery,
    variables: { pageSize: limit },
    locale,
  });

  return (data.products?.items ?? [])
    .map((item) => item?.url_key)
    .filter((key): key is string => Boolean(key));
}
