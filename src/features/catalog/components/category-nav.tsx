import Link from "next/link";
import type { Locale } from "@/lib/config/store";
import { routes } from "@/lib/routes";
import type { MenuCategory } from "../types";

type Props = { locale: Locale; categories: MenuCategory[] };

/** Unstyled nested category menu. Receives data through props only. */
export function CategoryNav({ locale, categories }: Props) {
  if (categories.length === 0) return null;

  return (
    <ul>
      {categories.map((category) => (
        <li key={category.uid}>
          <Link href={routes.category(locale, category.urlPath)}>
            {category.name}
          </Link>
          <CategoryNav locale={locale} categories={category.children} />
        </li>
      ))}
    </ul>
  );
}
