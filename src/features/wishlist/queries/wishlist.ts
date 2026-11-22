import { graphql } from "@/lib/graphql/generated";

export const WishlistFieldsFragment = graphql(`
  fragment WishlistFields on Wishlist {
    id
    items_count
    items_v2(pageSize: 100) {
      items {
        id
        product {
          uid
          sku
          name
          url_key
          stock_status
          ...ProductPrice
        }
      }
    }
  }
`);

/** The customer's (default) wishlist; `customer` is null when signed out. */
export const WishlistQuery = graphql(`
  query Wishlist {
    customer {
      wishlists {
        ...WishlistFields
      }
    }
  }
`);

/** Server-side: whether the wishlist feature is enabled in Magento. */
export const WishlistConfigQuery = graphql(`
  query WishlistConfig {
    storeConfig {
      magento_wishlist_general_is_enabled
    }
  }
`);
