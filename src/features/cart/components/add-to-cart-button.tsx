"use client";

import { useState } from "react";
import { useAddToCart } from "../hooks/use-cart";

/** Unstyled. Shows Magento's business errors (e.g. out of stock) as returned. */
export function AddToCartButton({ sku }: { sku: string }) {
  const { addToCart, loading } = useAddToCart();
  const [messages, setMessages] = useState<string[]>([]);

  async function handleClick() {
    setMessages([]);
    try {
      const errors = await addToCart(sku);
      setMessages(errors.map((e) => e.message));
    } catch {
      setMessages(["Could not add the product. Please try again."]);
    }
  }

  return (
    <div>
      <button type="button" onClick={handleClick} disabled={loading}>
        {loading ? "Adding…" : "Add to cart"}
      </button>
      {messages.map((message) => (
        <p key={message} role="alert">
          {message}
        </p>
      ))}
    </div>
  );
}
