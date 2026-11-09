import { graphql } from "@/lib/graphql/generated";

export const ProductUrlKeysQuery = graphql(`
  query ProductUrlKeys($pageSize: Int!) {
    products(search: "", pageSize: $pageSize) {
      items {
        url_key
      }
    }
  }
`);
