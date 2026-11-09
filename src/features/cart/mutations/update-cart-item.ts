import { graphql } from "@/lib/graphql/generated";

export const UpdateCartItemMutation = graphql(`
  mutation UpdateCartItem($cartId: String!, $itemUid: ID!, $quantity: Float!) {
    updateCartItems(
      input: {
        cart_id: $cartId
        cart_items: [{ cart_item_uid: $itemUid, quantity: $quantity }]
      }
    ) {
      cart {
        ...CartFields
      }
    }
  }
`);
