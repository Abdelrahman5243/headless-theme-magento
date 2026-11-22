import { graphql } from "@/lib/graphql/generated";

/** Email and shipping address in one request (mutations run in order). */
export const SetShippingDetailsMutation = graphql(`
  mutation SetShippingDetails(
    $cartId: String!
    $email: String!
    $address: CartAddressInput!
  ) {
    setGuestEmailOnCart(input: { cart_id: $cartId, email: $email }) {
      cart {
        email
      }
    }
    setShippingAddressesOnCart(
      input: { cart_id: $cartId, shipping_addresses: [{ address: $address }] }
    ) {
      cart {
        ...CheckoutCartFields
      }
    }
  }
`);
