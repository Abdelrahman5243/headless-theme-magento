import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Pagination } from "@/components/shared/pagination";
import { ProductList } from "@/features/catalog";
import { searchProducts, SearchForm } from "@/features/search";
import { enterLocale, findLocaleStore } from "@/i18n/server";
import { routes } from "@/lib/routes";
import { pageHrefs, parsePageParam } from "@/lib/utils/pagination";

/** Reads `?q=` / `?page=`: rendered per request (results cached by query). */
export const instant = false;

type Props = PageProps<"/[locale]/search">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!(await findLocaleStore(locale))) return {};
  const t = await getTranslations({ locale, namespace: "search" });
  // Search result pages are thin/duplicate content: keep them out of indexes.
  return { title: t("title"), robots: { index: false, follow: true } };
}

export default async function SearchPage({ params, searchParams }: Props) {
  const [{ locale }, { q, page: pageParam }] = await Promise.all([params, searchParams]);
  const store = await enterLocale(locale);
  const t = await getTranslations({ locale, namespace: "search" });

  const query = typeof q === "string" ? q.trim() : "";
  const page = parsePageParam(pageParam);
  if (page === null) notFound();

  const result = query ? await searchProducts(locale, query, page) : null;
  if (query && !result) notFound();

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <h1 className="mb-4 text-2xl font-semibold">{t("title")}</h1>
      <SearchForm locale={locale} defaultValue={query} />
      {!query && <p className="py-8 text-muted">{t("prompt")}</p>}
      {result && result.totalCount === 0 && (
        <p className="py-8 text-muted">{t("noResults", { query })}</p>
      )}
      {result && result.totalCount > 0 && (
        <>
          <p className="pt-4">{t("results", { count: result.totalCount, query })}</p>
          <ProductList
            products={result.products}
            intlLocale={store.intlLocale}
            emptyMessage="catalog.empty"
          />
          <Pagination
            currentPage={result.currentPage}
            totalPages={result.totalPages}
            hrefs={pageHrefs(result.currentPage, result.totalPages, (p) =>
              routes.search(query, p),
            )}
          />
        </>
      )}
    </main>
  );
}
