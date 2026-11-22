import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Pagination } from "@/components/shared/pagination";
import {
  getCategoryAlternates,
  getCategoryPage,
  ProductList,
} from "@/features/catalog";
import { enterLocale } from "@/i18n/server";
import { routes, toLanguageAlternates } from "@/lib/routes";
import { pageHrefs, parsePageParam } from "@/lib/utils/pagination";

/**
 * Reads `?page=`, so the route renders per request. `instant = false` lets it
 * await that data without a <Suspense> boundary; the data itself is cached in
 * the service. The static shell streams first, so notFound() is a soft 404:
 * status 200 + not-found UI + `noindex` (decided trade-off).
 */
export const instant = false;

type Props = PageProps<"/[locale]/category/[...slug]">;

async function resolveRequest({ params, searchParams }: Props) {
  const [{ locale, slug }, { page: pageParam }] = await Promise.all([
    params,
    searchParams,
  ]);
  const store = await enterLocale(locale);
  const page = parsePageParam(pageParam);
  if (page === null) notFound();

  const data = await getCategoryPage(locale, slug.join("/"), page);
  if (!data) notFound();
  return { locale, store, page, data };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { locale, page, data } = await resolveRequest(props);
  const { category } = data;
  const alternates = await getCategoryAlternates(category.uid, page);
  return {
    title: category.meta_title || category.name,
    description: category.meta_description,
    alternates: {
      canonical: alternates[locale],
      languages: toLanguageAlternates(alternates),
    },
  };
}

export default async function CategoryPage(props: Props) {
  const { store, data } = await resolveRequest(props);
  const urlPath = data.category.url_path ?? "";

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-semibold">{data.category.name}</h1>
      <ProductList
        products={data.products}
        intlLocale={store.intlLocale}
        emptyMessage="catalog.empty"
      />
      <Pagination
        currentPage={data.currentPage}
        totalPages={data.totalPages}
        hrefs={pageHrefs(data.currentPage, data.totalPages, (page) =>
          routes.category(urlPath, page),
        )}
      />
    </main>
  );
}
