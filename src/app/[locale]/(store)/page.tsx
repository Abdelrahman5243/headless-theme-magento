import type { Metadata } from "next";
import { CmsContent } from "@/features/cms";
import { getHomePage } from "@/features/cms/services/get-cms-page";
import { getPathname } from "@/i18n/navigation";
import { enterLocale, findLocaleStore, getRoutedStores } from "@/i18n/server";
import { routes, toLanguageAlternates } from "@/lib/routes";
import { getStoreBranding } from "@/lib/store/server";

/** Home content is the CMS page Magento configures as home (per Store View). */
export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!(await findLocaleStore(locale))) return {};
  const [stores, page] = await Promise.all([getRoutedStores(), getHomePage(locale)]);
  const path = (l: string) => getPathname({ locale: l, href: routes.home() });
  return {
    ...(page?.meta_title ? { title: page.meta_title } : {}),
    ...(page?.meta_description ? { description: page.meta_description } : {}),
    alternates: {
      canonical: path(locale),
      languages: toLanguageAlternates(
        Object.fromEntries(stores.map((s) => [s.locale, path(s.locale)])),
      ),
    },
  };
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  await enterLocale(locale);
  const [page, branding] = await Promise.all([getHomePage(locale), getStoreBranding(locale)]);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <h1 className="sr-only">{page?.title || branding.defaultTitle}</h1>
      <CmsContent html={page?.content} />
    </main>
  );
}
