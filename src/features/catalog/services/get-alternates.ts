import { cacheLife, cacheTag } from "next/cache";
import { LOCALES, type Locale } from "@/lib/config/store";
import { magentoFetch } from "@/lib/graphql/server/magento-fetch";
import { routes } from "@/lib/routes";
import {
  CategoryUrlPathByUidQuery,
  ProductUrlKeyBySkuQuery,
} from "../queries/alternates";

type Alternates = Partial<Record<Locale, string>>;

/**
 * URL keys and paths can differ per Store View, so the equivalent page in each
 * locale is resolved by a stable identifier (sku / uid), never by reusing the
 * current URL. Locales without an equivalent are omitted.
 */
export async function getProductAlternates(sku: string): Promise<Alternates> {
  "use cache";
  cacheLife("hours");
  cacheTag(`product-alternates:${sku}`);

  const entries = await Promise.all(
    LOCALES.map(async (locale) => {
      const data = await magentoFetch({
        query: ProductUrlKeyBySkuQuery,
        variables: { sku },
        locale,
      });
      const urlKey = data.products?.items?.[0]?.url_key;
      return [locale, urlKey ? routes.product(locale, urlKey) : null] as const;
    }),
  );
  return Object.fromEntries(entries.filter(([, path]) => path));
}

export async function getCategoryAlternates(
  uid: string,
  page = 1,
): Promise<Alternates> {
  "use cache";
  cacheLife("hours");
  cacheTag(`category-alternates:${uid}`);

  const entries = await Promise.all(
    LOCALES.map(async (locale) => {
      const data = await magentoFetch({
        query: CategoryUrlPathByUidQuery,
        variables: { uid },
        locale,
      });
      const urlPath = data.categoryList?.[0]?.url_path;
      return [
        locale,
        urlPath ? routes.category(locale, urlPath, page) : null,
      ] as const;
    }),
  );
  return Object.fromEntries(entries.filter(([, path]) => path));
}
