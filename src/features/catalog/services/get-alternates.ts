import { cacheLife, cacheTag } from "next/cache";
import { getPathname } from "@/i18n/navigation";
import { getRoutedStores } from "@/i18n/server";
import type { Locale } from "@/lib/store";
import { magentoFetch } from "@/lib/graphql/server/magento-fetch";
import { routes } from "@/lib/routes";
import {
  CategoryUrlPathByUidQuery,
  ProductUrlKeyBySkuQuery,
} from "../queries/alternates";

type Alternates = Partial<Record<Locale, string>>;

const hasPath = (
  entry: readonly [Locale, string | null],
): entry is readonly [Locale, string] => entry[1] !== null;

/**
 * URL keys and paths can differ per Store View, so the equivalent page in each
 * locale is resolved by a stable identifier (sku / uid), never by reusing the
 * current URL. Locales without an equivalent are omitted.
 */
export async function getProductAlternates(sku: string): Promise<Alternates> {
  "use cache";
  cacheLife("hours");
  cacheTag(`product-alternates:${sku}`);

  const stores = await getRoutedStores();
  const entries = await Promise.all(
    stores.map(async ({ locale }) => {
      const data = await magentoFetch({
        query: ProductUrlKeyBySkuQuery,
        variables: { sku },
        locale,
      });
      const urlKey = data.products?.items?.[0]?.url_key;
      return [
        locale,
        urlKey ? getPathname({ locale, href: routes.product(urlKey) }) : null,
      ] as const;
    }),
  );
  return Object.fromEntries(entries.filter(hasPath));
}

export async function getCategoryAlternates(
  uid: string,
  page = 1,
): Promise<Alternates> {
  "use cache";
  cacheLife("hours");
  cacheTag(`category-alternates:${uid}`);

  const stores = await getRoutedStores();
  const entries = await Promise.all(
    stores.map(async ({ locale }) => {
      const data = await magentoFetch({
        query: CategoryUrlPathByUidQuery,
        variables: { uid },
        locale,
      });
      const urlPath = data.categoryList?.[0]?.url_path;
      return [
        locale,
        urlPath
          ? getPathname({ locale, href: routes.category(urlPath, page) })
          : null,
      ] as const;
    }),
  );
  return Object.fromEntries(entries.filter(hasPath));
}
