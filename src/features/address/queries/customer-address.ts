import { graphql } from "@/lib/graphql/generated";

/** A saved customer address, including this Magento's custom fields. */
export const CustomerAddressFieldsFragment = graphql(`
  fragment CustomerAddressFields on CustomerAddress {
    id
    firstname
    lastname
    telephone
    street
    building_number
    floor_number
    apartment_number
    mark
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
