import { graphql } from "@/lib/graphql/generated";

/**
 * On success the /api/graphql proxy clears the cart cookie (the cart is no
 * longer active in Magento).
 */
export const PlaceOrderMutation = graphql(`
  mutation PlaceOrder($cartId: String!) {
    placeOrder(input: { cart_id: $cartId }) {
      orderV2 {
        number
      }
      errors {
        code
        message
      }
    }
  }
`);
