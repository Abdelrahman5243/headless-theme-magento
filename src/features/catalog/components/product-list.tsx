import { EmptyState } from "@/components/shared/empty-state";
import type { MessageKey } from "@/i18n/types";
import type { ProductCard as ProductCardData } from "../types";
import { ProductCard } from "./product-card";

type Props = {
  products: ProductCardData[];
  intlLocale: string;
  /** Empty-state message (translation key). */
  emptyMessage: MessageKey;
};

/** The one product grid: category pages and search results use it. */
export function ProductList({ products, intlLocale, emptyMessage }: Props) {
  if (products.length === 0) return <EmptyState message={emptyMessage} />;

  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((product, index) => (
        <li key={product.uid}>
          {/* First row is above the fold on mobile: load eagerly for LCP. */}
          <ProductCard product={product} intlLocale={intlLocale} priority={index < 2} />
        </li>
      ))}
    </ul>
  );
}
