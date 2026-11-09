import { graphql } from "@/lib/graphql/generated";

export const AddToCartMutation = graphql(`
  mutation AddToCart($cartId: String!, $sku: String!, $quantity: Float!) {
    addProductsToCart(
      cartId: $cartId
      cartItems: [{ sku: $sku, quantity: $quantity }]
    ) {
      cart {
        ...CartFields
      }
      user_errors {
        code
        message
      }
    }
  }
`);
