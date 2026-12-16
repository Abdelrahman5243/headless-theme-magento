"use client";

import { useApolloClient, useMutation, useQuery } from "@apollo/client/react";
import { CART_SESSION_ID } from "@/features/cart";
import type { CartAddressInput, ShippingAddressInput } from "@/lib/graphql/generated/graphql";
import { placeOrderErrorCode } from "../errors";
import { PlaceOrderMutation } from "../mutations/place-order";
import { SetPaymentMethodMutation } from "../mutations/set-payment-method";
import { SetShippingAddressMutation } from "../mutations/set-shipping-address";
import { SetShippingDetailsMutation } from "../mutations/set-shipping-details";
import { SetShippingMethodMutation } from "../mutations/set-shipping-method";
import { CheckoutCartQuery } from "../queries/checkout-cart";

const session = { cartId: CART_SESSION_ID };

/** Checkout state; always fresh from Magento (prices, methods may change). */
export function useCheckoutCart() {
  const { data, loading, error, refetch } = useQuery(CheckoutCartQuery, {
    variables: session,
    ssr: false,
    fetchPolicy: "network-only",
  });
  return { cart: data?.cart ?? null, loading, error, refetch };
}

/* Each mutation returns the cart; Apollo merges it into the single Cart entity. */

/** Guests: email + address in one request. */
export function useSetShippingDetails() {
  const [mutate, state] = useMutation(SetShippingDetailsMutation);
  const setShippingDetails = (email: string, address: CartAddressInput) =>
    mutate({ variables: { ...session, email, address } });
  return { setShippingDetails, ...state };
}

/** Signed-in customers: saved address id or a new address. */
export function useSetShippingAddress() {
  const [mutate, state] = useMutation(SetShippingAddressMutation);
  const setShippingAddress = (shippingAddress: ShippingAddressInput) =>
    mutate({ variables: { ...session, shippingAddress } });
  return { setShippingAddress, ...state };
}

export function useSetShippingMethod() {
  const [mutate, state] = useMutation(SetShippingMethodMutation);
  const setShippingMethod = (carrierCode: string, methodCode: string) =>
    mutate({ variables: { ...session, carrierCode, methodCode } });
  return { setShippingMethod, ...state };
}

export function useSetPaymentMethod() {
  const [mutate, state] = useMutation(SetPaymentMethodMutation);
  const setPaymentMethod = (code: string) =>
    mutate({ variables: { ...session, code } });
  return { setPaymentMethod, ...state };
}

type PlaceOrderResult = { orderNumber: string } | { errorCode: string };

export function usePlaceOrder() {
  const client = useApolloClient();
  const [mutate, state] = useMutation(PlaceOrderMutation);

  async function placeOrder(): Promise<PlaceOrderResult> {
    let number: string | undefined;
    try {
      const { data } = await mutate({ variables: session });
      number = data?.placeOrder?.orderV2?.number;
    } catch (error) {
      const errorCode = placeOrderErrorCode(error);
      if (errorCode) return { errorCode };
      throw error;
    }
    if (number) {
      // The cart is gone server-side; drop it so the header count resets.
      client.cache.evict({ id: "Cart:{}" });
      client.cache.gc();
      return { orderNumber: number };
    }
    return { errorCode: "UNDEFINED" };
  }
  return { placeOrder, ...state };
}
