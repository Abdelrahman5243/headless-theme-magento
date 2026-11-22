import { graphql } from "@/lib/graphql/generated";

export const OrderAddressFieldsFragment = graphql(`
  fragment OrderAddressFields on OrderAddress {
    firstname
    lastname
    street
    city
    region
    postcode
    country_code
    telephone
  }
`);

/** One order of the signed-in customer (null data when signed out). */
export const CustomerOrderQuery = graphql(`
  query CustomerOrder($number: String!) {
    customer {
      orders(filter: { number: { eq: $number } }) {
        items {
          id
          number
          order_date
          status
          shipping_method
          payment_methods {
            name
          }
          shipping_address {
            ...OrderAddressFields
          }
          items {
            id
            product_name
            product_sku
            product_url_key
            quantity_ordered
            product_sale_price {
              value
              currency
            }
          }
          total {
            subtotal { value currency }
            total_shipping { value currency }
            grand_total { value currency }
          }
        }
      }
    }
  }
`);
