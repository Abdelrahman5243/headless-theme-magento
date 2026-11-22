import { graphql } from "@/lib/graphql/generated";

/** `customer` is null when signed out (the proxy short-circuits it). */
export const CustomerAddressesQuery = graphql(`
  query CustomerAddresses {
    customer {
      addresses {
        ...CustomerAddressFields
      }
    }
  }
`);
