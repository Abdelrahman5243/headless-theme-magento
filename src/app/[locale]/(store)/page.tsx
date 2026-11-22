import type { Metadata } from "next";
import { ArrowRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { getCategoryTree } from "@/features/catalog";
import { CmsContent } from "@/features/cms";
import { getHomePage } from "@/features/cms/services/get-cms-page";
import { getPathname, Link } from "@/i18n/navigation";
import { enterLocale, findLocaleStore, getRoutedStores } from "@/i18n/server";
import { routes, toLanguageAlternates } from "@/lib/routes";

/** Home = Magento's CMS home page (banners) + the category tree as entry points. */
export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!(await findLocaleStore(locale))) return {};
  const [stores, page] = await Promise.all([getRoutedStores(), getHomePage(locale)]);
  const path = (l: string) => getPathname({ locale: l, href: routes.home() });
  return {
    ...(page?.meta_title ? { title: page.meta_title } : {}),
    ...(page?.meta_description ? { description: page.meta_description } : {}),
    alternates: {
      canonical: path(locale),
      languages: toLanguageAlternates(Object.fromEntries(stores.map((s) => [s.locale, path(s.locale)]))),
    },
  };
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const store = await enterLocale(locale);
  const [page, categories, t] = await Promise.all([
    getHomePage(locale),
    getCategoryTree(locale),
    getTranslations({ locale, namespace: "catalog" }),
  ]);

  return (
    <main>
      <h1 className="sr-only">{page?.title || store.storeName}</h1>
      {page?.content && (
        <div className="container-page pt-6">
          <CmsContent html={page.content} />
        </div>
      )}

      {categories.length > 0 && (
        <section aria-labelledby="shop-by-category" className="container-page pt-14">
          <h2 id="shop-by-category" className="mb-6 text-xl font-semibold tracking-tight sm:text-2xl">
            {t("shopByCategory")}
          </h2>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {categories.map((category) => (
              <li key={category.uid}>
                <Link
                  href={routes.category(category.urlPath)}
                  className="group flex h-full min-h-20 items-center justify-between gap-3 rounded-lg bg-muted/70 px-4 py-4 text-sm font-medium transition-colors hover:bg-muted"
                >
                  <span className="line-clamp-2">{category.name}</span>
                  <ArrowRightIcon
                    aria-hidden
                    className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
