import { graphql } from "@/lib/graphql/generated";

/** Never add `id` here: the cart ID must stay server-side. */
export const CartFieldsFragment = graphql(`
  fragment CartFields on Cart {
    total_quantity
    prices {
      subtotal_excluding_tax { value currency }
      grand_total { value currency }
    }
    items {
      uid
      quantity
      product {
        uid
        sku
        name
        url_key
        small_image { url label }
      }
      prices {
        price { value currency }
        row_total { value currency }
      }
    }
  }
`);

export const CartQuery = graphql(`
  query Cart($cartId: String!) {
    cart(cart_id: $cartId) {
      ...CartFields
    }
  }
`);
