import { getTranslations } from "next-intl/server";
import { getCategoryTree } from "@/features/catalog";
import { Link } from "@/i18n/navigation";
import type { StoreView } from "@/lib/store";
import { routes } from "@/lib/routes";
import { getStoreBranding } from "@/lib/store/server";
import { LanguageSwitcher } from "./language-switcher";

/** Footer: shop and account links, language, Magento's copyright line. */
export async function Footer({ store }: { store: StoreView }) {
  const { locale } = store;
  const [t, tc, categories, branding] = await Promise.all([
    getTranslations({ locale, namespace: "nav" }),
    getTranslations({ locale, namespace: "customer" }),
    getCategoryTree(locale),
    getStoreBranding(locale),
  ]);

  const account = [
    { href: routes.account(), label: tc("account") },
    { href: routes.wishlist(), label: tc("wishlist") },
    { href: routes.addresses(), label: tc("addressBook") },
    { href: routes.cart(), label: t("cartLink") },
  ];

  return (
    <footer className="mt-16 border-t bg-muted/40">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <p className="text-lg font-semibold tracking-tight">{store.storeName}</p>
          <LanguageSwitcher />
        </div>
        <div className="lg:col-span-2">
          <h2 className="mb-3 text-sm font-semibold">{t("footerShop")}</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {categories.slice(0, 12).map((category) => (
              <li key={category.uid}>
                <Link href={routes.category(category.urlPath)} className="text-muted-foreground hover:text-foreground">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold">{t("footerAccount")}</h2>
          <ul className="flex flex-col gap-2 text-sm">
            {account.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted-foreground hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {branding.copyright && (
        <div className="border-t">
          <p className="container-page py-5 text-xs text-muted-foreground">{branding.copyright}</p>
        </div>
      )}
    </footer>
  );
}
