import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { PageHeader } from "@/components/shared/page-header";
import { Pagination } from "@/components/shared/pagination";
import { getCategoryAlternates, getCategoryPage, ProductList } from "@/features/catalog";
import { Link } from "@/i18n/navigation";
import { enterLocale } from "@/i18n/server";
import { routes, toLanguageAlternates } from "@/lib/routes";
import { parsePageParam } from "@/lib/utils/pagination";

/**
 * Reads `?page=`, so the route renders per request. `instant = false` lets it
 * await that data without a <Suspense> boundary; the data itself is cached in
 * the service. The static shell streams first, so notFound() is a soft 404:
 * status 200 + not-found UI + `noindex` (decided trade-off).
 */
export const instant = false;

type Props = PageProps<"/[locale]/category/[...slug]">;

async function resolveRequest({ params, searchParams }: Props) {
  const [{ locale, slug }, { page: pageParam }] = await Promise.all([params, searchParams]);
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
  const { locale, store, data } = await resolveRequest(props);
  const t = await getTranslations({ locale, namespace: "catalog" });
  const { category } = data;
  const urlPath = category.url_path ?? "";
  const subcategories = (category.children ?? [])
    .filter((c) => c?.include_in_menu && c.url_path)
    .sort((a, b) => (a!.position ?? 0) - (b!.position ?? 0));

  return (
    <main className="container-page">
      <Breadcrumbs
        items={[
          ...(category.breadcrumbs ?? [])
            .filter((b) => b?.category_name)
            .map((b) => ({
              label: b!.category_name!,
              href: b!.category_url_path ? routes.category(b!.category_url_path) : undefined,
            })),
          { label: category.name ?? "" },
        ]}
      />
      <PageHeader title={category.name} description={t("productCount", { count: data.totalCount })} />

      {subcategories.length > 0 && (
        <ul className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          {subcategories.map((sub) => (
            <li key={sub!.uid} className="shrink-0">
              <Link
                href={routes.category(sub!.url_path!)}
                className="inline-flex h-9 items-center rounded-full border px-4 text-sm transition-colors hover:border-foreground"
              >
                {sub!.name}
              </Link>
            </li>
          ))}
        </ul>
      )}

      <ProductList products={data.products} intlLocale={store.intlLocale} emptyMessage="catalog.empty" />
      <Pagination
        currentPage={data.currentPage}
        totalPages={data.totalPages}
        hrefFor={(page) => routes.category(urlPath, page)}
      />
    </main>
  );
}
