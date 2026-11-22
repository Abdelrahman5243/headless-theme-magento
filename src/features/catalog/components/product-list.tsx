import { EmptyState } from "@/components/shared/empty-state";
import { Price } from "@/components/shared/price";
import { Link } from "@/i18n/navigation";
import type { MessageKey } from "@/i18n/types";
import { routes } from "@/lib/routes";
import type { ProductCard } from "../types";

type Props = {
  products: ProductCard[];
  intlLocale: string;
  /** Empty-state message (translation key). */
  emptyMessage: MessageKey;
};

/** The one product listing: category pages and search results use it. */
export function ProductList({ products, intlLocale, emptyMessage }: Props) {
  if (products.length === 0) return <EmptyState message={emptyMessage} />;

  return (
    <ul className="mt-4 flex flex-col gap-2">
      {products.map((product) => (
        <li key={product.uid} className="flex gap-3">
          {product.url_key ? (
            <Link href={routes.product(product.url_key)}>{product.name}</Link>
          ) : (
            <span>{product.name}</span>
          )}
          <Price money={product.price_range.minimum_price.final_price} intlLocale={intlLocale} />
        </li>
      ))}
    </ul>
  );
}
