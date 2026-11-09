import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategoryAlternates, getCategoryPage } from "@/features/catalog";
import { isLocale } from "@/lib/config/store";
import { toLanguageAlternates } from "@/lib/routes";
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
  const [{ locale, slug }, { page: pageParam }] = await Promise.all([
    params,
    searchParams,
  ]);
  const page = parsePageParam(pageParam);
  if (!isLocale(locale) || page === null) notFound();

  const data = await getCategoryPage(locale, slug.join("/"), page);
  if (!data) notFound();
  return { locale, page, data };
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

/** Temporary: renders raw data until the category UI is built. */
export default async function CategoryPage(props: Props) {
  const { data } = await resolveRequest(props);

  return (
    <main>
      <h1>{data.category.name}</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </main>
  );
}
