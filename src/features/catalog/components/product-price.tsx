import { useTranslations } from "next-intl";
import { cn } from "cn";
import { formatPrice } from "@/lib/i18n/format";

type Money = { value?: number | null; currency?: string | null } | null | undefined;

type Props = {
  priceRange: {
    minimum_price: {
      regular_price: Money;
      final_price: Money;
      discount?: { percent_off?: number | null } | null;
    };
  };
  intlLocale: string;
  size?: "sm" | "lg";
};

/** Final price, plus the struck-through regular price when Magento discounts it. */
export function ProductPrice({ priceRange, intlLocale, size = "sm" }: Props) {
  const t = useTranslations("catalog");
  const { final_price, regular_price, discount } = priceRange.minimum_price;
  if (final_price?.value == null || !final_price.currency) return null;
  const onSale = (discount?.percent_off ?? 0) > 0 && regular_price?.value != null;

  return (
    <p className={cn("flex flex-wrap items-baseline gap-x-2", size === "lg" ? "text-2xl" : "text-sm")}>
      <span className={cn("font-semibold tabular-nums", onSale && "text-sale")}>
        <span className="sr-only">{onSale ? t("salePrice") : t("price")}: </span>
        <bdi>{formatPrice(intlLocale, final_price.value, final_price.currency)}</bdi>
      </span>
      {onSale && (
        <s className={cn("text-muted-foreground tabular-nums", size === "lg" ? "text-base" : "text-xs")}>
          <span className="sr-only">{t("regularPrice")}: </span>
          <bdi>{formatPrice(intlLocale, regular_price!.value!, regular_price!.currency ?? final_price.currency)}</bdi>
        </s>
      )}
    </p>
  );
}
