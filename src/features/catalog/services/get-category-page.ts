import { cacheLife, cacheTag } from "next/cache";
import type { Locale } from "@/lib/config/store";
import { isMagentoError, MAGENTO_ERROR_CATEGORY } from "@/lib/errors";
import { magentoFetch } from "@/lib/graphql/server/magento-fetch";
import { CategoryPageQuery } from "../queries/category-page";
import type { CategoryPage } from "../types";

export const CATEGORY_PAGE_SIZE = 12;

/**
 * Returns null when the category does not exist or the page is out of range,
 * so the route can respond with 404. Other errors propagate.
 */
export async function getCategoryPage(
  locale: Locale,
  urlPath: string,
  page: number,
): Promise<CategoryPage | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag(`category:${urlPath}`);

  try {
    const data = await magentoFetch({
      query: CategoryPageQuery,
      variables: { urlPath, pageSize: CATEGORY_PAGE_SIZE, currentPage: page },
      locale,
    });

    const category = data.categoryList?.[0];
    if (!category) return null;

    return {
      category,
      products: (data.products?.items ?? []).filter((item) => item !== null),
      totalCount: data.products?.total_count ?? 0,
      currentPage: data.products?.page_info?.current_page ?? page,
      totalPages: data.products?.page_info?.total_pages ?? 1,
    };
  } catch (error) {
    // Magento rejects currentPage > total_pages as an input error.
    if (
      isMagentoError(error) &&
      error.hasCategory(MAGENTO_ERROR_CATEGORY.input)
    ) {
      return null;
    }
    throw error;
  }
}
