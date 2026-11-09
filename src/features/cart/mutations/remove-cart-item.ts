import { graphql } from "@/lib/graphql/generated";

export const RemoveCartItemMutation = graphql(`
  mutation RemoveCartItem($cartId: String!, $itemUid: ID!) {
    removeItemFromCart(input: { cart_id: $cartId, cart_item_uid: $itemUid }) {
      cart {
        ...CartFields
      }
    }
  }
`);
