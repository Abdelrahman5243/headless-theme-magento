import { Link } from "@/i18n/navigation";
import { routes } from "@/lib/routes";
import type { MenuCategory } from "../types";

type Props = { categories: MenuCategory[] };

/** Unstyled nested category menu. Receives data through props only. */
export function CategoryNav({ categories }: Props) {
  if (categories.length === 0) return null;

  return (
    <ul>
      {categories.map((category) => (
        <li key={category.uid}>
          <Link href={routes.category(category.urlPath)}>
            {category.name}
          </Link>
          <CategoryNav categories={category.children} />
        </li>
      ))}
    </ul>
  );
}
