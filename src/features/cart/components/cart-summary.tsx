"use client";

import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingState } from "@/components/shared/loading-state";
import { Price } from "@/components/shared/price";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useStore } from "@/lib/store/client";
import { routes } from "@/lib/routes";
import { useCart, useRemoveCartItem, useUpdateCartItem } from "../hooks/use-cart";

export function CartSummary() {
  const t = useTranslations("cart");
  const { intlLocale } = useStore().store;
  const { cart, loading, error, refetch } = useCart();
  const { updateItem, loading: updating } = useUpdateCartItem();
  const { removeItem, loading: removing } = useRemoveCartItem();
  const busy = updating || removing;

  if (loading && !cart) return <LoadingState />;
  if (error && !cart) {
    return <ErrorState error={error} message="cart.loadError" onRetry={() => refetch()} />;
  }

  const items = (cart?.items ?? []).filter((item) => item !== null);
  if (items.length === 0) return <EmptyState message="cart.empty" />;

  return (
    <section className="flex flex-col gap-4">
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item.uid} className="flex flex-wrap items-center gap-3">
            {item.product.url_key ? (
              <Link href={routes.product(item.product.url_key)}>
                {item.product.name}
              </Link>
            ) : (
              <span>{item.product.name}</span>
            )}
            <span>× {item.quantity}</span>
            <Price money={item.prices?.row_total} intlLocale={intlLocale} />
            <Button
              variant="secondary"
              aria-label={t("decrease")}
              disabled={busy || item.quantity <= 1}
              onClick={() => updateItem(item.uid, item.quantity - 1)}
            >
              −
            </Button>
            <Button
              variant="secondary"
              aria-label={t("increase")}
              disabled={busy}
              onClick={() => updateItem(item.uid, item.quantity + 1)}
            >
              +
            </Button>
            <Button variant="secondary" disabled={busy} onClick={() => removeItem(item.uid)}>
              {t("remove")}
            </Button>
          </li>
        ))}
      </ul>
      <p className="font-semibold">
        {t("total")}: <Price money={cart?.prices?.grand_total} intlLocale={intlLocale} />
      </p>
      <Link
        href={routes.checkout()}
        className="self-start rounded bg-primary px-4 py-2 text-sm text-primary-foreground"
      >
        {t("checkout")}
      </Link>
    </section>
  );
}
