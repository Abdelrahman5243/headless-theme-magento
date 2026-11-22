"use client";

import { ShoppingBagIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useStore } from "@/lib/store/client";
import { useUiStore } from "@/store/ui";
import { useCart } from "../hooks/use-cart";
import { CartContents } from "./cart-contents";

/** Header cart button + slide-over cart (opens from the inline end side). */
export function CartDrawer() {
  const t = useTranslations("cart");
  const tc = useTranslations("common");
  const { direction } = useStore().store;
  const { cart } = useCart();
  const open = useUiStore((s) => s.cartOpen);
  const setOpen = useUiStore((s) => s.setCartOpen);
  const count = cart?.total_quantity ?? 0;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label={t("openCart", { count })}
        className="relative flex size-10 items-center justify-center rounded-md hover:bg-muted"
      >
        <ShoppingBagIcon aria-hidden className="size-5" />
        {count > 0 && (
          <span className="absolute end-1 top-1 flex min-w-4.5 items-center justify-center rounded-full bg-primary px-1 text-[0.625rem] leading-4.5 font-semibold text-primary-foreground tabular-nums">
            {count}
          </span>
        )}
      </SheetTrigger>
      <SheetContent
        closeLabel={tc("close")}
        side={direction === "rtl" ? "left" : "right"}
        className="flex w-full flex-col gap-0 p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b p-4">
          <SheetTitle>{t("title")}</SheetTitle>
          <SheetDescription className="sr-only">{t("drawerDescription")}</SheetDescription>
        </SheetHeader>
        <CartContents compact onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}
