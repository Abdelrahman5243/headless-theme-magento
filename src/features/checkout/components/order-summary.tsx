"use client";

import { useState } from "react";
import { Price } from "@/components/shared/price";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { errorMessageKey } from "@/lib/errors/messages";
import type { CheckoutCartFieldsFragment } from "@/lib/graphql/generated/graphql";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import type { MessageKey } from "@/i18n/types";
import { routes } from "@/lib/routes";
import { useStore } from "@/lib/store/client";
import { placeOrderErrorKey } from "../errors";
import { usePlaceOrder } from "../hooks/use-checkout";

export function OrderSummary({ cart }: { cart: CheckoutCartFieldsFragment }) {
  const t = useTranslations();
  const { intlLocale } = useStore().store;
  const router = useRouter();
  const { placeOrder, loading } = usePlaceOrder();
  const [error, setError] = useState<MessageKey | null>(null);

  const ready =
    Boolean(cart.email) &&
    Boolean(cart.shipping_addresses[0]?.selected_shipping_method) &&
    Boolean(cart.selected_payment_method?.code);

  async function handlePlaceOrder() {
    setError(null);
    try {
      const result = await placeOrder();
      if ("orderNumber" in result) {
        router.push(routes.checkoutSuccess(result.orderNumber));
      } else {
        setError(placeOrderErrorKey(result.errorCode, t.has));
      }
    } catch (e) {
      setError(errorMessageKey(e));
    }
  }

  return (
    <section className="flex flex-col gap-3 rounded border border-border p-4">
      <h2 className="text-lg font-semibold">{t("checkout.summary")}</h2>
      <p className="flex justify-between">
        <span>{t("checkout.subtotal")}</span>
        <Price money={cart.prices?.subtotal_excluding_tax} intlLocale={intlLocale} />
      </p>
      <p className="flex justify-between font-semibold">
        <span>{t("checkout.total")}</span>
        <Price money={cart.prices?.grand_total} intlLocale={intlLocale} />
      </p>
      {error && <Alert tone="error">{t(error)}</Alert>}
      <Button
        onClick={handlePlaceOrder}
        disabled={!ready}
        loading={loading}
        loadingLabel={t("common.loading")}
      >
        {t("checkout.placeOrder")}
      </Button>
    </section>
  );
}
