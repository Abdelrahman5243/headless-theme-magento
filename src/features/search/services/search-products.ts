import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { isMagentoError, MAGENTO_ERROR_CATEGORY } from "@/lib/errors";
import { magentoFetch } from "@/lib/graphql/server/magento-fetch";
import type { ProductCardFragment } from "@/lib/graphql/generated/graphql";
import type { Locale } from "@/lib/store";
import { SearchProductsQuery } from "../queries/search-products";

export const SEARCH_PAGE_SIZE = 12;

export type SearchResult = {
  products: ProductCardFragment[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
};

/** Null when the page is out of range (Magento input error). */
export async function searchProducts(
  locale: Locale,
  search: string,
  page: number,
): Promise<SearchResult | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("search");

  try {
    const data = await magentoFetch({
      query: SearchProductsQuery,
      variables: { search, pageSize: SEARCH_PAGE_SIZE, currentPage: page },
      locale,
    });
    return {
      products: (data.products?.items ?? []).filter((item) => item !== null),
      totalCount: data.products?.total_count ?? 0,
      currentPage: data.products?.page_info?.current_page ?? page,
      totalPages: data.products?.page_info?.total_pages ?? 1,
    };
  } catch (error) {
    if (isMagentoError(error) && error.hasCategory(MAGENTO_ERROR_CATEGORY.input)) {
      return null;
    }
    throw error;
  }
}
