"use client";

import Link from "next/link";
import type { Locale } from "@/lib/config/store";
import { routes } from "@/lib/routes";
import { useCart } from "../hooks/use-cart";

export function CartCount({ locale }: { locale: Locale }) {
  const { cart } = useCart();
  return (
    <Link href={routes.cart(locale)}>Cart ({cart?.total_quantity ?? 0})</Link>
  );
}
