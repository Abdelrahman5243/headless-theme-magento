"use client";

import { useMutation, useQuery } from "@apollo/client/react";
import { CART_SESSION_ID } from "../constants";
import { AddToCartMutation } from "../mutations/add-to-cart";
import { RemoveCartItemMutation } from "../mutations/remove-cart-item";
import { UpdateCartItemMutation } from "../mutations/update-cart-item";
import { CartQuery } from "../queries/cart";

const session = { cartId: CART_SESSION_ID };

/** Private data: browser-only (`ssr: false`), always revalidated. */
export function useCart() {
  const { data, loading, error, refetch } = useQuery(CartQuery, {
    variables: session,
    ssr: false,
    fetchPolicy: "cache-and-network",
  });
  return { cart: data?.cart ?? null, loading, error, refetch };
}

/**
 * Mutations return the full cart; Apollo normalizes it into the single Cart
 * entity, so every component using useCart() updates without refetching.
 */
export function useAddToCart() {
  const [mutate, state] = useMutation(AddToCartMutation);

  async function addToCart(sku: string, quantity = 1) {
    const { data } = await mutate({
      variables: { ...session, sku, quantity },
      // A first add creates the cart, but CartQuery may still hold the `null`
      // it got before a cart existed; point it at the returned cart.
      update(cache, { data: result }) {
        const cart = result?.addProductsToCart?.cart;
        if (cart) cache.writeQuery({ query: CartQuery, variables: session, data: { cart } });
      },
    });
    return data?.addProductsToCart?.user_errors?.filter((e) => e !== null) ?? [];
  }
  return { addToCart, ...state };
}

export function useUpdateCartItem() {
  const [mutate, state] = useMutation(UpdateCartItemMutation);
  const updateItem = (itemUid: string, quantity: number) =>
    mutate({ variables: { ...session, itemUid, quantity } });
  return { updateItem, ...state };
}

export function useRemoveCartItem() {
  const [mutate, state] = useMutation(RemoveCartItemMutation);
  const removeItem = (itemUid: string) =>
    mutate({ variables: { ...session, itemUid } });
  return { removeItem, ...state };
}
