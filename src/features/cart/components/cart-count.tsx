"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { routes } from "@/lib/routes";
import { useCart } from "../hooks/use-cart";

export function CartCount() {
  const t = useTranslations("nav");
  const { cart } = useCart();
  return (
    <Link href={routes.cart()}>{t("cart", { count: cart?.total_quantity ?? 0 })}</Link>
  );
}
