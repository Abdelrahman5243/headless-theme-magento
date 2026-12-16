import { graphql } from "@/lib/graphql/generated";

/** A saved customer address. */
export const CustomerAddressFieldsFragment = graphql(`
  fragment CustomerAddressFields on CustomerAddress {
    id
    firstname
    lastname
    telephone
    street
    city
    region {
      region_id
      region
    }
    postcode
    country_code
    default_shipping
    default_billing
  }
`);
