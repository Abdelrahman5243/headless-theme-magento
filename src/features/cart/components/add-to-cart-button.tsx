"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { errorMessageKey } from "@/lib/errors/messages";
import type { MessageKey } from "@/i18n/types";
import { cartErrorKey } from "../errors";
import { useAddToCart } from "../hooks/use-cart";

type Feedback = { tone: "error" | "success"; message: MessageKey } | null;

export function AddToCartButton({ sku }: { sku: string }) {
  const t = useTranslations();
  const { addToCart, loading } = useAddToCart();
  const [feedback, setFeedback] = useState<Feedback>(null);

  async function handleClick() {
    setFeedback(null);
    try {
      const [userError] = await addToCart(sku);
      setFeedback(
        userError
          ? { tone: "error", message: cartErrorKey(userError.code, t.has) }
          : { tone: "success", message: "cart.added" },
      );
    } catch (error) {
      setFeedback({ tone: "error", message: errorMessageKey(error) });
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <Button onClick={handleClick} loading={loading} loadingLabel={t("common.loading")}>
        {t("cart.addToCart")}
      </Button>
      {feedback && <Alert tone={feedback.tone}>{t(feedback.message)}</Alert>}
    </div>
  );
}
