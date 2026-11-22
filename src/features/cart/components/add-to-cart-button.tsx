"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import type { MessageKey } from "@/i18n/types";
import { errorMessageKey } from "@/lib/errors/messages";
import { useUiStore } from "@/store/ui";
import { cartErrorKey } from "../errors";
import { useAddToCart } from "../hooks/use-cart";

/** Product page purchase control: quantity + add; opens the cart drawer. */
export function AddToCartButton({ sku, withQuantity = false }: { sku: string; withQuantity?: boolean }) {
  const t = useTranslations();
  const { addToCart, loading } = useAddToCart();
  const openCart = useUiStore((s) => s.setCartOpen);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState<MessageKey | null>(null);

  async function handleClick() {
    setError(null);
    try {
      const [userError] = await addToCart(sku, quantity);
      if (userError) setError(cartErrorKey(userError.code, t.has));
      else openCart(true);
    } catch (e) {
      setError(errorMessageKey(e));
    }
  }

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex gap-3">
        {withQuantity && (
          <QuantityStepper
            value={quantity}
            onChange={setQuantity}
            disabled={loading}
            labels={{
              decrease: t("cart.decrease"),
              increase: t("cart.increase"),
              quantity: t("cart.quantity"),
            }}
            className="h-12"
          />
        )}
        <Button size="lg" className="flex-1" onClick={handleClick} loading={loading} loadingLabel={t("common.loading")}>
          {t("cart.addToCart")}
        </Button>
      </div>
      {error && <Alert tone="error">{t(error)}</Alert>}
    </div>
  );
}
