import { graphql } from "@/lib/graphql/generated";

/** Used to resolve the same entity's URL in another Store View. */
export const ProductUrlKeyBySkuQuery = graphql(`
  query ProductUrlKeyBySku($sku: String!) {
    products(filter: { sku: { eq: $sku } }, pageSize: 1) {
      items {
        url_key
      }
    }
  }
`);

export const CategoryUrlPathByUidQuery = graphql(`
  query CategoryUrlPathByUid($uid: String!) {
    categoryList(filters: { category_uid: { eq: $uid } }) {
      url_path
    }
  }
`);
