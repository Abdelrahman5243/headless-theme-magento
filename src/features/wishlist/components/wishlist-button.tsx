"use client";

import { HeartIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { routes } from "@/lib/routes";
import { useWishlist, useWishlistMutations } from "../hooks/use-wishlist";

/** Product page toggle; signed-out visitors get a sign-in link instead. */
export function WishlistButton({ sku }: { sku: string }) {
  const t = useTranslations();
  const { wishlist, items, signedOut, loading: loadingList } = useWishlist();
  const { addItem, removeItem, loading } = useWishlistMutations();

  if (loadingList) return <div className="h-12" aria-hidden />;
  if (signedOut || !wishlist) {
    return (
      <Button asChild variant="outline" size="lg">
        <Link href={routes.signIn()}>
          <HeartIcon aria-hidden />
          {t("wishlist.signInToSave")}
        </Link>
      </Button>
    );
  }

  const item = items.find((i) => i.product?.sku === sku);

  async function toggle() {
    try {
      if (item) {
        await removeItem(wishlist!.id!, item.id);
        toast.success(t("wishlist.removed"));
      } else {
        const errors = await addItem(wishlist!.id!, sku);
        if (errors.length) toast.error(t("wishlist.error"));
        else toast.success(t("wishlist.saved"));
      }
    } catch {
      toast.error(t("wishlist.error"));
    }
  }

  return (
    <Button variant="outline" size="lg" onClick={toggle} loading={loading} loadingLabel={t("common.loading")} aria-pressed={Boolean(item)}>
      <HeartIcon aria-hidden className={cn(item && "fill-current text-sale")} />
      {t(item ? "wishlist.remove" : "wishlist.add")}
    </Button>
  );
}
