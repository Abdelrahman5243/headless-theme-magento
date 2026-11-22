"use client";

import { useTranslations } from "next-intl";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingState } from "@/components/shared/loading-state";
import { Price } from "@/components/shared/price";
import { Button } from "@/components/ui/button";
import { AddToCartButton } from "@/features/cart";
import { useSignInRedirect } from "@/features/customer/hooks/use-customer";
import { Link } from "@/i18n/navigation";
import { routes } from "@/lib/routes";
import { useStore } from "@/lib/store/client";
import { useWishlist, useWishlistMutations } from "../hooks/use-wishlist";

export function WishlistView() {
  const t = useTranslations("wishlist");
  const { intlLocale } = useStore().store;
  const { wishlist, items, signedOut, loading, error, refetch } = useWishlist();
  const { removeItem, loading: removing } = useWishlistMutations();
  const redirecting = useSignInRedirect(signedOut);

  if (loading || redirecting) return <LoadingState />;
  if (error || !wishlist) return <ErrorState error={error} onRetry={() => refetch()} />;
  if (items.length === 0) return <EmptyState message="wishlist.empty" />;

  return (
    <ul className="flex flex-col gap-4">
      {items.map((item) => (
        <li key={item.id} className="flex flex-wrap items-center gap-3">
          {item.product?.url_key ? (
            <Link href={routes.product(item.product.url_key)}>{item.product.name}</Link>
          ) : (
            <span>{item.product?.name}</span>
          )}
          <Price money={item.product?.price_range.minimum_price.final_price} intlLocale={intlLocale} />
          {item.product?.sku && item.product.stock_status === "IN_STOCK" && (
            <AddToCartButton sku={item.product.sku} />
          )}
          <Button
            variant="secondary"
            disabled={removing}
            onClick={() => removeItem(wishlist.id!, item.id)}
          >
            {t("remove")}
          </Button>
        </li>
      ))}
    </ul>
  );
}
