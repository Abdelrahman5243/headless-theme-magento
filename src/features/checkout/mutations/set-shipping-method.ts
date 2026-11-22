import { graphql } from "@/lib/graphql/generated";

export const SetShippingMethodMutation = graphql(`
  mutation SetShippingMethod(
    $cartId: String!
    $carrierCode: String!
    $methodCode: String!
  ) {
    setShippingMethodsOnCart(
      input: {
        cart_id: $cartId
        shipping_methods: [{ carrier_code: $carrierCode, method_code: $methodCode }]
      }
    ) {
      cart {
        ...CheckoutCartFields
      }
    }
  }
`);
