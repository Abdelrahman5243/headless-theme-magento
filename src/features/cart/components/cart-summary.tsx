"use client";

import Link from "next/link";
import type { Locale } from "@/lib/config/store";
import { routes } from "@/lib/routes";
import {
  useCart,
  useRemoveCartItem,
  useUpdateCartItem,
} from "../hooks/use-cart";

/** Unstyled cart contents with quantity update and removal. */
export function CartSummary({ locale }: { locale: Locale }) {
  const { cart, loading, error } = useCart();
  const { updateItem, loading: updating } = useUpdateCartItem();
  const { removeItem, loading: removing } = useRemoveCartItem();
  const busy = updating || removing;

  if (loading && !cart) return <p>Loading…</p>;
  if (error && !cart) return <p role="alert">Could not load the cart.</p>;

  const items = (cart?.items ?? []).filter((item) => item !== null);
  if (items.length === 0) return <p>Your cart is empty.</p>;

  return (
    <section>
      <ul>
        {items.map((item) => (
          <li key={item.uid}>
            {item.product.url_key ? (
              <Link href={routes.product(locale, item.product.url_key)}>
                {item.product.name}
              </Link>
            ) : (
              item.product.name
            )}{" "}
            × {item.quantity} = {item.prices?.row_total.value}{" "}
            {item.prices?.row_total.currency}
            <button
              type="button"
              disabled={busy}
              onClick={() => updateItem(item.uid, item.quantity + 1)}
            >
              +
            </button>
            <button
              type="button"
              disabled={busy || item.quantity <= 1}
              onClick={() => updateItem(item.uid, item.quantity - 1)}
            >
              −
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => removeItem(item.uid)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      <p>
        Total: {cart?.prices?.grand_total?.value}{" "}
        {cart?.prices?.grand_total?.currency}
      </p>
    </section>
  );
}
