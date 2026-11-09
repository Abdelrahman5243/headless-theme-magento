import { graphql } from "@/lib/graphql/generated";

export const StoreConfigQuery = graphql(`
  query StoreConfig {
    storeConfig {
      store_code
      store_name
      locale
      base_currency_code
    }
  }
`);
