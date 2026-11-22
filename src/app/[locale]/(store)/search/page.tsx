import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Pagination } from "@/components/shared/pagination";
import { ProductList } from "@/features/catalog";
import { searchProducts, SearchForm } from "@/features/search";
import { enterLocale, findLocaleStore } from "@/i18n/server";
import { routes } from "@/lib/routes";
import { parsePageParam } from "@/lib/utils/pagination";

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
    <main className="container-page">
      <PageHeader
        title={t("title")}
        description={
          result
            ? result.totalCount > 0
              ? t("results", { count: result.totalCount, query })
              : t("noResults", { query })
            : t("prompt")
        }
      >
        <div className="mt-2 max-w-2xl">
          <SearchForm locale={locale} defaultValue={query} size="lg" />
        </div>
      </PageHeader>
      {result && result.totalCount > 0 && (
        <>
          <ProductList products={result.products} intlLocale={store.intlLocale} emptyMessage="catalog.empty" />
          <Pagination
            currentPage={result.currentPage}
            totalPages={result.totalPages}
            hrefFor={(p) => routes.search(query, p)}
          />
        </>
      )}
    </main>
  );
}
