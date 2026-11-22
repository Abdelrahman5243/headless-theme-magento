import { graphql } from "@/lib/graphql/generated";

/**
 * Signed-in customers: a saved address (`customer_address_id`) or a new one.
 * No guest email: Magento rejects setGuestEmailOnCart for customers.
 */
export const SetShippingAddressMutation = graphql(`
  mutation SetShippingAddress($cartId: String!, $shippingAddress: ShippingAddressInput!) {
    setShippingAddressesOnCart(
      input: { cart_id: $cartId, shipping_addresses: [$shippingAddress] }
    ) {
      cart {
        ...CheckoutCartFields
      }
    }
  }
`);
