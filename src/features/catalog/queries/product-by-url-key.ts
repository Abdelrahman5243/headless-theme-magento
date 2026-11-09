import { graphql } from "@/lib/graphql/generated";

export const ProductByUrlKeyQuery = graphql(`
  query ProductByUrlKey($urlKey: String!) {
    products(filter: { url_key: { eq: $urlKey } }, pageSize: 1) {
      items {
        ...ProductDetails
      }
    }
  }
`);
