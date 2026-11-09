import Link from "next/link";
import { CategoryNav, getCategoryTree } from "@/features/catalog";
import type { Locale } from "@/lib/config/store";
import { routes } from "@/lib/routes";
import { LanguageSwitcher } from "./language-switcher";

export async function Header({ locale }: { locale: Locale }) {
  const categories = await getCategoryTree(locale);

  return (
    <header>
      <Link href={routes.home(locale)}>Home</Link>
      <nav aria-label="Categories">
        <CategoryNav locale={locale} categories={categories} />
      </nav>
      <LanguageSwitcher current={locale} />
    </header>
  );
}
