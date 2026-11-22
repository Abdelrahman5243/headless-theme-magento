import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getPathname } from "@/i18n/navigation";
import { getRoutedStores } from "@/i18n/server";
import { isMagentoError, MAGENTO_ERROR_CATEGORY } from "@/lib/errors";
import { magentoFetch } from "@/lib/graphql/server/magento-fetch";
import type { Locale } from "@/lib/store";
import { CmsHomeIdentifierQuery, CmsPageQuery } from "../queries/cms-page";
import type { CmsPage } from "../types";

/** Returns null when Magento has no such (active) page for this Store View. */
export async function getCmsPage(
  locale: Locale,
  identifier: string,
): Promise<CmsPage | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(`cms:${identifier}`);

  try {
    const data = await magentoFetch({
      query: CmsPageQuery,
      variables: { identifier },
      locale,
    });
    return data.cmsPage ?? null;
  } catch (error) {
    if (isMagentoError(error) && error.hasCategory(MAGENTO_ERROR_CATEGORY.noSuchEntity)) {
      return null;
    }
    throw error;
  }
}

/** Magento stores "identifier|id" for the default page; keep the identifier. */
export async function getHomePage(locale: Locale): Promise<CmsPage | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("cms-home");

  const data = await magentoFetch({ query: CmsHomeIdentifierQuery, locale });
  const identifier = data.storeConfig?.cms_home_page?.split("|")[0];
  return identifier ? getCmsPage(locale, identifier) : null;
}

/** hreflang paths: the same identifier must exist in each Store View. */
export async function getCmsAlternates(
  identifier: string,
): Promise<Partial<Record<Locale, string>>> {
  const stores = await getRoutedStores();
  const entries = await Promise.all(
    stores.map(async ({ locale }) => {
      const page = await getCmsPage(locale, identifier);
      return [locale, page ? getPathname({ locale, href: `/${identifier}` }) : null] as const;
    }),
  );
  return Object.fromEntries(entries.filter(([, path]) => path !== null)) as Partial<
    Record<Locale, string>
  >;
}
