import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { ProductImage } from "@/components/shared/product-image";
import { QuickAddButton } from "@/features/cart";
import { Link } from "@/i18n/navigation";
import { routes } from "@/lib/routes";
import type { ProductCard as ProductCardData } from "../types";
import { ProductPrice } from "./product-price";

type Props = { product: ProductCardData; intlLocale: string; priority?: boolean };

/** Dawn-style card: image-led, name, price, sale / sold-out badges, quick add. */
export function ProductCard({ product, intlLocale, priority }: Props) {
  const t = useTranslations("catalog");
  const inStock = product.stock_status === "IN_STOCK";
  const percentOff = Math.round(product.price_range.minimum_price.discount?.percent_off ?? 0);
  const href = product.url_key ? routes.product(product.url_key) : null;
  const name = product.name ?? "";

  const image = (
    <ProductImage
      src={product.image?.url}
      alt={product.image?.label || name}
      priority={priority}
      className={inStock ? "transition-transform duration-300 group-hover/card:scale-[1.02]" : "opacity-60"}
    />
  );

  return (
    <article className="group/card relative flex flex-col gap-3">
      <div className="relative">
        {href ? (
          <Link href={href} tabIndex={-1} aria-hidden>
            {image}
          </Link>
        ) : (
          image
        )}
        <div className="pointer-events-none absolute start-2 top-2 flex flex-col items-start gap-1">
          {!inStock && <Badge variant="secondary">{t("soldOut")}</Badge>}
          {inStock && percentOff > 0 && (
            <Badge className="bg-sale text-sale-foreground">{t("percentOff", { percent: percentOff })}</Badge>
          )}
        </div>
        {inStock && product.sku && (
          <div className="absolute end-2 bottom-2">
            <QuickAddButton sku={product.sku} name={name} />
          </div>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="line-clamp-2 text-sm leading-snug">
          {href ? (
            <Link href={href} className="after:absolute after:inset-0 after:content-[''] hover:underline focus-visible:outline-none">
              {name}
            </Link>
          ) : (
            name
          )}
        </h3>
        <ProductPrice priceRange={product.price_range} intlLocale={intlLocale} />
      </div>
    </article>
  );
}
