import { graphql } from "@/lib/graphql/generated";

/** Billing address = shipping address, then the payment method. */
export const SetPaymentMethodMutation = graphql(`
  mutation SetPaymentMethod($cartId: String!, $code: String!) {
    setBillingAddressOnCart(
      input: { cart_id: $cartId, billing_address: { same_as_shipping: true } }
    ) {
      cart {
        email
      }
    }
    setPaymentMethodOnCart(
      input: { cart_id: $cartId, payment_method: { code: $code } }
    ) {
      cart {
        ...CheckoutCartFields
      }
    }
  }
`);
