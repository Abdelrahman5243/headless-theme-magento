import { graphql } from "@/lib/graphql/generated";

/** Checkout state of the session cart. Never select `id` (see cart feature). */
export const CheckoutCartFieldsFragment = graphql(`
  fragment CheckoutCartFields on Cart {
    email
    total_quantity
    items {
      uid
      quantity
      product {
        uid
        name
        image { url label }
      }
      prices {
        row_total { value currency }
      }
    }
    shipping_addresses {
      firstname
      lastname
      street
      city
      postcode
      telephone
      country { code }
      region { region_id }
      available_shipping_methods {
        carrier_code
        method_code
        carrier_title
        method_title
        amount { value currency }
        available
      }
      selected_shipping_method {
        carrier_code
        method_code
      }
    }
    available_payment_methods {
      code
      title
    }
    selected_payment_method {
      code
    }
    prices {
      subtotal_excluding_tax { value currency }
      grand_total { value currency }
    }
  }
`);

export const CheckoutCartQuery = graphql(`
  query CheckoutCart($cartId: String!) {
    cart(cart_id: $cartId) {
      ...CheckoutCartFields
    }
  }
`);
