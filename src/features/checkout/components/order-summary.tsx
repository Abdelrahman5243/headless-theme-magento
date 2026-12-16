"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Price } from "@/components/shared/price";
import { ProductImage } from "@/components/shared/product-image";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { useRouter } from "@/i18n/navigation";
import type { MessageKey } from "@/i18n/types";
import { errorMessageKey } from "@/lib/errors/messages";
import type { CheckoutCartFieldsFragment } from "@/lib/graphql/generated/graphql";
import { routes } from "@/lib/routes";
import { useStore } from "@/lib/store/client";
import { placeOrderErrorKey } from "../errors";
import { usePlaceOrder } from "../hooks/use-checkout";

/** Sticky summary: items, totals and the final action. */
export function OrderSummary({ cart }: { cart: CheckoutCartFieldsFragment }) {
  const t = useTranslations();
  const { intlLocale } = useStore().store;
  const router = useRouter();
  const { placeOrder, loading } = usePlaceOrder();
  const [error, setError] = useState<MessageKey | null>(null);

  const items = (cart.items ?? []).filter((item) => item !== null);
  const shipping = cart.shipping_addresses[0]?.selected_shipping_method;
  const shippingAmount = cart.shipping_addresses[0]?.available_shipping_methods?.find(
    (m) => m?.carrier_code === shipping?.carrier_code && m?.method_code === shipping?.method_code,
  )?.amount;
  const ready = Boolean(cart.email) && Boolean(shipping) && Boolean(cart.selected_payment_method?.code);

  async function handlePlaceOrder() {
    setError(null);
    try {
      const result = await placeOrder();
      if ("orderNumber" in result) router.push(routes.checkoutSuccess(result.orderNumber));
      else setError(placeOrderErrorKey(result.errorCode, t.has));
    } catch (e) {
      setError(errorMessageKey(e));
    }
  }

  return (
    <aside className="flex h-fit flex-col gap-5 rounded-lg bg-muted/60 p-6 lg:sticky lg:top-24">
      <h2 className="text-lg font-semibold">
        {t("checkout.summary")}{" "}
        <span className="text-sm font-normal text-muted-foreground">
          ({t("checkout.items", { count: cart.total_quantity })})
        </span>
      </h2>
      <ul className="-mt-2 flex max-h-72 flex-col gap-3 overflow-y-auto pt-2">
        {items.map((item) => (
          <li key={item.uid} className="flex items-center gap-3">
            <div className="relative">
              <ProductImage src={item.product.image?.url} alt={item.product.name ?? ""} sizes="56px" className="w-14 bg-background" />
              <span className="absolute -end-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-foreground text-[0.65rem] text-background tabular-nums">
                {item.quantity}
              </span>
            </div>
            <span className="line-clamp-2 flex-1 text-sm">{item.product.name}</span>
            <span className="text-sm">
              <Price money={item.prices?.row_total} intlLocale={intlLocale} />
            </span>
          </li>
        ))}
      </ul>
      <dl className="flex flex-col gap-2 border-t pt-4 text-sm">
        <div className="flex justify-between">
          <dt>{t("checkout.subtotal")}</dt>
          <dd><Price money={cart.prices?.subtotal_excluding_tax} intlLocale={intlLocale} /></dd>
        </div>
        {shippingAmount && (
          <div className="flex justify-between">
            <dt>{t("checkout.shipping")}</dt>
            <dd><Price money={shippingAmount} intlLocale={intlLocale} /></dd>
          </div>
        )}
        <div className="flex justify-between border-t pt-3 text-base font-semibold">
          <dt>{t("checkout.total")}</dt>
          <dd><Price money={cart.prices?.grand_total} intlLocale={intlLocale} /></dd>
        </div>
      </dl>
      {error && <Alert tone="error">{t(error)}</Alert>}
      <Button size="lg" onClick={handlePlaceOrder} disabled={!ready} loading={loading} loadingLabel={t("common.loading")}>
        {t("checkout.placeOrder")}
      </Button>
    </aside>
  );
}
