"use client";

import { PlusIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { errorMessageKey } from "@/lib/errors/messages";
import { useUiStore } from "@/store/ui";
import { cartErrorKey } from "../errors";
import { useAddToCart } from "../hooks/use-cart";

/** Compact add-to-cart for product cards; opens the cart drawer on success. */
export function QuickAddButton({ sku, name }: { sku: string; name: string }) {
  const t = useTranslations();
  const { addToCart, loading } = useAddToCart();
  const openCart = useUiStore((s) => s.setCartOpen);

  async function handleClick() {
    try {
      const [userError] = await addToCart(sku);
      if (userError) toast.error(t(cartErrorKey(userError.code, t.has)));
      else openCart(true);
    } catch (error) {
      toast.error(t(errorMessageKey(error)));
    }
  }

  return (
    <Button
      size="icon-sm"
      variant="outline"
      onClick={handleClick}
      loading={loading}
      loadingLabel={t("common.loading")}
      aria-label={t("catalog.quickAdd", { name })}
      className="relative z-10 rounded-full bg-background/90 shadow-sm backdrop-blur-sm"
    >
      <PlusIcon aria-hidden />
    </Button>
  );
}
