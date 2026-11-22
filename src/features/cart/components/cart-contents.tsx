"use client";

import { ShoppingBagIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingState } from "@/components/shared/loading-state";
import { Price } from "@/components/shared/price";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { routes } from "@/lib/routes";
import { useStore } from "@/lib/store/client";
import { useCart, useRemoveCartItem, useUpdateCartItem } from "../hooks/use-cart";
import { CartLine } from "./cart-line";

/**
 * Cart lines + subtotal + checkout action. One implementation for the
 * drawer (`compact`) and the cart page. `onNavigate` closes the drawer.
 */
export function CartContents({ compact = false, onNavigate }: { compact?: boolean; onNavigate?: () => void }) {
  const t = useTranslations("cart");
  const { intlLocale } = useStore().store;
  const { cart, loading, error, refetch } = useCart();
  const { updateItem, loading: updating } = useUpdateCartItem();
  const { removeItem, loading: removing } = useRemoveCartItem();
  const busy = updating || removing;

  if (loading && !cart) return <LoadingState />;
  if (error && !cart) return <ErrorState error={error} message="cart.loadError" onRetry={() => refetch()} />;

  const items = (cart?.items ?? []).filter((item) => item !== null);
  if (items.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 py-12 text-center">
        <ShoppingBagIcon aria-hidden className="size-10 text-muted-foreground/60" />
        <p className="text-muted-foreground">{t("empty")}</p>
        <Button asChild variant="outline" onClick={onNavigate}>
          <Link href={routes.home()}>{t("continueShopping")}</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className={compact ? "flex min-h-0 flex-1 flex-col" : "grid gap-10 lg:grid-cols-[1fr_22rem]"}>
      <ul className={compact ? "min-h-0 flex-1 divide-y overflow-y-auto px-4" : "divide-y border-y"}>
        {items.map((item) => (
          <CartLine
            key={item.uid}
            item={item}
            intlLocale={intlLocale}
            busy={busy}
            onQuantity={(quantity) => updateItem(item.uid, quantity)}
            onRemove={() => removeItem(item.uid)}
          />
        ))}
      </ul>
      <div className={compact ? "flex flex-col gap-3 border-t p-4" : "flex h-fit flex-col gap-4 rounded-lg bg-muted/60 p-6 lg:sticky lg:top-24"}>
        <p className="flex items-baseline justify-between">
          <span>{t("subtotal")}</span>
          <span className="text-lg font-semibold">
            <Price money={cart?.prices?.subtotal_excluding_tax} intlLocale={intlLocale} />
          </span>
        </p>
        <p className="text-xs text-muted-foreground">{t("shippingAtCheckout")}</p>
        <Button asChild size="lg" onClick={onNavigate}>
          <Link href={routes.checkout()}>{t("checkout")}</Link>
        </Button>
        {compact && (
          <Button asChild variant="link" className="self-center" onClick={onNavigate}>
            <Link href={routes.cart()}>{t("viewCart")}</Link>
          </Button>
        )}
      </div>
    </div>
  );
}
