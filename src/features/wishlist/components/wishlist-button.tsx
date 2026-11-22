"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import type { MessageKey } from "@/i18n/types";
import { routes } from "@/lib/routes";
import { useWishlist, useWishlistMutations } from "../hooks/use-wishlist";

type Feedback = { tone: "success" | "error"; message: MessageKey } | null;

/** Toggle for the product page; signed-out visitors get a sign-in link. */
export function WishlistButton({ sku }: { sku: string }) {
  const t = useTranslations();
  const { wishlist, items, signedOut, loading: loadingList } = useWishlist();
  const { addItem, removeItem, loading } = useWishlistMutations();
  const [feedback, setFeedback] = useState<Feedback>(null);

  if (loadingList) return null;
  if (signedOut || !wishlist) {
    return (
      <Link href={routes.signIn()} className="underline">
        {t("wishlist.signInToSave")}
      </Link>
    );
  }

  const item = items.find((i) => i.product?.sku === sku);

  async function toggle() {
    setFeedback(null);
    try {
      if (item) {
        await removeItem(wishlist!.id!, item.id);
        setFeedback({ tone: "success", message: "wishlist.removed" });
      } else {
        const errors = await addItem(wishlist!.id!, sku);
        setFeedback(
          errors.length
            ? { tone: "error", message: "wishlist.error" }
            : { tone: "success", message: "wishlist.saved" },
        );
      }
    } catch {
      setFeedback({ tone: "error", message: "wishlist.error" });
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <Button
        variant="secondary"
        onClick={toggle}
        loading={loading}
        loadingLabel={t("common.loading")}
        aria-pressed={Boolean(item)}
      >
        {t(item ? "wishlist.remove" : "wishlist.add")}
      </Button>
      {feedback && <Alert tone={feedback.tone}>{t(feedback.message)}</Alert>}
    </div>
  );
}
