import { graphql } from "@/lib/graphql/generated";

/**
 * On success the /api/graphql proxy clears the cart cookie (the cart is no
 * longer active in Magento). A refused order comes back as a GraphQL error.
 */
export const PlaceOrderMutation = graphql(`
  mutation PlaceOrder($cartId: String!) {
    placeOrder(input: { cart_id: $cartId }) {
      orderV2 {
        number
      }
    }
  }
`);
