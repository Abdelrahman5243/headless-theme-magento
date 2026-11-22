"use client";

import { useState } from "react";
import { Alert } from "@/components/ui/alert";
import { RadioOption } from "@/components/ui/radio-option";
import { errorMessageKey } from "@/lib/errors/messages";
import type { CheckoutCartFieldsFragment } from "@/lib/graphql/generated/graphql";
import { useTranslations } from "next-intl";
import type { MessageKey } from "@/i18n/types";
import { useSetPaymentMethod } from "../hooks/use-checkout";

/** Methods and titles come from Magento (enabled payment methods). */
export function PaymentMethodStep({ cart }: { cart: CheckoutCartFieldsFragment }) {
  const t = useTranslations();
  const { setPaymentMethod, loading } = useSetPaymentMethod();
  const [error, setError] = useState<MessageKey | null>(null);
  // Shown immediately on click; Magento's selection takes over once saved.
  const [pending, setPending] = useState<string | null>(null);
  const selectedCode = pending ?? cart.selected_payment_method?.code ?? null;
  const methods = (cart.available_payment_methods ?? []).filter((m) => m !== null);

  async function choose(code: string) {
    setError(null);
    setPending(code);
    try {
      await setPaymentMethod(code);
    } catch (e) {
      setError(errorMessageKey(e));
    } finally {
      setPending(null);
    }
  }

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-lg font-semibold">{t("checkout.paymentMethod")}</h2>
      <div role="radiogroup" className="flex flex-col gap-2">
        {methods.map((method) => (
          <RadioOption
            key={method.code}
            name="payment-method"
            disabled={loading}
            checked={selectedCode === method.code}
            onChange={() => choose(method.code)}
            label={method.title}
          />
        ))}
      </div>
      {error && <Alert tone="error">{t(error)}</Alert>}
    </section>
  );
}
