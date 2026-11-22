import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { CmsContent } from "@/features/cms";
import { getCmsAlternates, getCmsPage } from "@/features/cms/services/get-cms-page";
import { enterLocale, findLocaleStore } from "@/i18n/server";
import { toLanguageAlternates } from "@/lib/routes";

/**
 * Magento CMS pages by identifier: /en/about-us, /ar/customer-service, ...
 * Specific routes (cart, checkout, product, ...) take precedence. Pages are
 * rendered on first request and cached; unknown identifiers return a real 404.
 */
type Props = PageProps<"/[locale]/[...slug]">;

/** Cache Components needs one param; CMS pages are not listable via GraphQL. */
export function generateStaticParams() {
  return [{ slug: ["__cms__"] }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!(await findLocaleStore(locale))) return {};
  const identifier = slug.join("/");
  const page = await getCmsPage(locale, identifier);
  if (!page) return {};

  const alternates = await getCmsAlternates(identifier);
  return {
    title: page.meta_title || page.title,
    description: page.meta_description,
    alternates: { canonical: alternates[locale], languages: toLanguageAlternates(alternates) },
  };
}

export default async function CmsRoute({ params }: Props) {
  const { locale, slug } = await params;
  await enterLocale(locale);
  const page = await getCmsPage(locale, slug.join("/"));
  if (!page) notFound();

  return (
    <main className="container-page pb-8">
      <PageHeader title={page.content_heading || page.title} />
      <CmsContent html={page.content} />
    </main>
  );
}
