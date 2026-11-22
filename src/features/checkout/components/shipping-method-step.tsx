"use client";

import { useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { Price } from "@/components/shared/price";
import { Alert } from "@/components/ui/alert";
import { RadioOption } from "@/components/ui/radio-option";
import { errorMessageKey } from "@/lib/errors/messages";
import type { CheckoutCartFieldsFragment } from "@/lib/graphql/generated/graphql";
import { useTranslations } from "next-intl";
import type { MessageKey } from "@/i18n/types";
import { useStore } from "@/lib/store/client";
import { useSetShippingMethod } from "../hooks/use-checkout";

/** Methods, titles and prices come from Magento for the saved address. */
export function ShippingMethodStep({ cart }: { cart: CheckoutCartFieldsFragment }) {
  const t = useTranslations();
  const { intlLocale } = useStore().store;
  const { setShippingMethod, loading } = useSetShippingMethod();
  const [error, setError] = useState<MessageKey | null>(null);
  // Shown immediately on click; Magento's selection takes over once saved.
  const [pending, setPending] = useState<string | null>(null);

  const address = cart.shipping_addresses[0];
  type Method = NonNullable<
    NonNullable<typeof address>["available_shipping_methods"]
  >[number];
  const methods = (address?.available_shipping_methods ?? []).filter(
    (m): m is NonNullable<Method> => m !== null && m.available,
  );
  const saved = address?.selected_shipping_method;
  const selectedKey =
    pending ?? (saved ? `${saved.carrier_code}_${saved.method_code}` : null);

  async function choose(carrierCode: string, methodCode: string) {
    setError(null);
    setPending(`${carrierCode}_${methodCode}`);
    try {
      await setShippingMethod(carrierCode, methodCode);
    } catch (e) {
      setError(errorMessageKey(e));
    } finally {
      setPending(null);
    }
  }

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-lg font-semibold">{t("checkout.shippingMethod")}</h2>
      {methods.length === 0 ? (
        <EmptyState message="checkout.noShippingMethods" />
      ) : (
        <div role="radiogroup" className="flex flex-col gap-2">
          {methods.map((method) => (
            <RadioOption
              key={`${method.carrier_code}_${method.method_code}`}
              name="shipping-method"
              disabled={loading}
              checked={selectedKey === `${method.carrier_code}_${method.method_code}`}
              onChange={() => choose(method.carrier_code, method.method_code ?? "")}
              label={[method.carrier_title, method.method_title].filter(Boolean).join(" — ")}
              aside={<Price money={method.amount} intlLocale={intlLocale} />}
            />
          ))}
        </div>
      )}
      {error && <Alert tone="error">{t(error)}</Alert>}
    </section>
  );
}
