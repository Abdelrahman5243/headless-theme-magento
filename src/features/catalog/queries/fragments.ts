import { graphql } from "@/lib/graphql/generated";

export const ProductPriceFragment = graphql(`
  fragment ProductPrice on ProductInterface {
    price_range {
      minimum_price {
        regular_price { value currency }
        final_price { value currency }
        discount { percent_off }
      }
    }
  }
`);

export const ProductDetailsFragment = graphql(`
  fragment ProductDetails on ProductInterface {
    __typename
    uid
    sku
    name
    url_key
    stock_status
    meta_title
    meta_description
    description { html }
    short_description { html }
    image { url label }
    media_gallery { url label disabled position }
    categories { uid name url_path }
    ...ProductPrice
  }
`);

export const ProductCardFragment = graphql(`
  fragment ProductCard on ProductInterface {
    __typename
    uid
    sku
    name
    url_key
    stock_status
    # small_image can return a broken relative path on some stores; image is
    # absolute and already resized by Magento.
    image { url label }
    ...ProductPrice
  }
`);
