import { cacheLife, cacheTag } from "next/cache";
import type { Locale } from "@/lib/config/store";
import { magentoFetch } from "@/lib/graphql/server/magento-fetch";
import {
  STORE_CONFIG_QUERY,
  type StoreConfigQuery,
} from "../queries/store-config";

/** Public, rarely-changing data. `locale` is part of the cache key. */
export async function getStoreInfo(locale: Locale) {
  "use cache";
  cacheLife("hours");
  cacheTag(`store-config:${locale}`);

  const data = await magentoFetch<StoreConfigQuery>({
    query: STORE_CONFIG_QUERY,
    locale,
  });
  return data.storeConfig;
}
