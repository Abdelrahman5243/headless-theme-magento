"use client";

import { useMutation, useQuery } from "@apollo/client/react";
import { AddToWishlistMutation, RemoveFromWishlistMutation } from "../mutations/wishlist";
import { WishlistQuery } from "../queries/wishlist";

/**
 * The customer's default wishlist. Signed out, the proxy answers `customer:
 * null` without calling Magento, so product pages can use this freely.
 */
export function useWishlist() {
  const { data, loading, error, refetch } = useQuery(WishlistQuery, { ssr: false });
  const customer = data?.customer;
  const wishlist = customer?.wishlists?.[0] ?? null;
  const items = (wishlist?.items_v2?.items ?? []).filter((item) => item !== null);
  return {
    signedOut: !loading && !error && data !== undefined && !customer,
    wishlist,
    items,
    loading,
    error,
    refetch,
  };
}

/** Mutations return the wishlist; Apollo merges it into the Wishlist entity. */
export function useWishlistMutations() {
  const [add, addState] = useMutation(AddToWishlistMutation);
  const [remove, removeState] = useMutation(RemoveFromWishlistMutation);

  async function addItem(wishlistId: string, sku: string) {
    const { data } = await add({ variables: { wishlistId, sku } });
    return (data?.addProductsToWishlist?.user_errors ?? []).filter((e) => e !== null);
  }
  const removeItem = (wishlistId: string, itemId: string) =>
    remove({ variables: { wishlistId, itemId } });

  return { addItem, removeItem, loading: addState.loading || removeState.loading };
}
