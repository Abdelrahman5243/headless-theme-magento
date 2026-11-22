import { getTranslations } from "next-intl/server";
import { CartCount } from "@/features/cart";
import { CategoryNav, getCategoryTree } from "@/features/catalog";
import { AccountLink } from "@/features/customer";
import { SearchForm } from "@/features/search";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/store";
import { routes } from "@/lib/routes";
import { LanguageSwitcher } from "./language-switcher";

export async function Header({ locale }: { locale: Locale }) {
  const [t, categories] = await Promise.all([
    getTranslations({ locale, namespace: "nav" }),
    getCategoryTree(locale),
  ]);

  return (
    <header>
      <Link href={routes.home()}>{t("home")}</Link>
      <nav aria-label={t("categories")}>
        <CategoryNav categories={categories} />
      </nav>
      <SearchForm locale={locale} />
      <AccountLink />
      <CartCount />
      <LanguageSwitcher />
    </header>
  );
}
