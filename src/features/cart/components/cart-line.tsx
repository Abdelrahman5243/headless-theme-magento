"use client";

import { Trash2Icon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Price } from "@/components/shared/price";
import { ProductImage } from "@/components/shared/product-image";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { Link } from "@/i18n/navigation";
import type { CartFieldsFragment } from "@/lib/graphql/generated/graphql";
import { routes } from "@/lib/routes";

type Item = NonNullable<NonNullable<CartFieldsFragment["items"]>[number]>;

type Props = {
  item: Item;
  intlLocale: string;
  busy: boolean;
  onQuantity: (quantity: number) => void;
  onRemove: () => void;
};

/** One cart row, shared by the cart drawer and the cart page. */
export function CartLine({ item, intlLocale, busy, onQuantity, onRemove }: Props) {
  const t = useTranslations("cart");
  const name = item.product.name ?? "";
  const href = item.product.url_key ? routes.product(item.product.url_key) : null;

  return (
    <li className="flex gap-4 py-4">
      <ProductImage
        src={item.product.image?.url}
        alt={item.product.image?.label || name}
        sizes="80px"
        className="w-20 shrink-0"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <p className="line-clamp-2 text-sm">
            {href ? (
              <Link href={href} className="hover:underline">
                {name}
              </Link>
            ) : (
              name
            )}
          </p>
          <span className="shrink-0 text-sm font-medium">
            <Price money={item.prices?.row_total} intlLocale={intlLocale} />
          </span>
        </div>
        <div className="flex items-center gap-2">
          <QuantityStepper
            value={item.quantity}
            onChange={onQuantity}
            disabled={busy}
            labels={{ decrease: t("decrease"), increase: t("increase"), quantity: t("quantity") }}
            className="h-9"
          />
          <button
            type="button"
            onClick={onRemove}
            disabled={busy}
            aria-label={t("removeItem", { name })}
            className="flex size-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-40"
          >
            <Trash2Icon aria-hidden className="size-4" />
          </button>
        </div>
      </div>
    </li>
  );
}
