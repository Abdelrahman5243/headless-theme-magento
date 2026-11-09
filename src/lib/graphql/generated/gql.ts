/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  mutation AddToCart($cartId: String!, $sku: String!, $quantity: Float!) {\n    addProductsToCart(\n      cartId: $cartId\n      cartItems: [{ sku: $sku, quantity: $quantity }]\n    ) {\n      cart {\n        ...CartFields\n      }\n      user_errors {\n        code\n        message\n      }\n    }\n  }\n": typeof types.AddToCartDocument,
    "\n  mutation CreateGuestCart {\n    createGuestCart {\n      cart {\n        id\n      }\n    }\n  }\n": typeof types.CreateGuestCartDocument,
    "\n  mutation RemoveCartItem($cartId: String!, $itemUid: ID!) {\n    removeItemFromCart(input: { cart_id: $cartId, cart_item_uid: $itemUid }) {\n      cart {\n        ...CartFields\n      }\n    }\n  }\n": typeof types.RemoveCartItemDocument,
    "\n  mutation UpdateCartItem($cartId: String!, $itemUid: ID!, $quantity: Float!) {\n    updateCartItems(\n      input: {\n        cart_id: $cartId\n        cart_items: [{ cart_item_uid: $itemUid, quantity: $quantity }]\n      }\n    ) {\n      cart {\n        ...CartFields\n      }\n    }\n  }\n": typeof types.UpdateCartItemDocument,
    "\n  fragment CartFields on Cart {\n    total_quantity\n    prices {\n      subtotal_excluding_tax { value currency }\n      grand_total { value currency }\n    }\n    items {\n      uid\n      quantity\n      product {\n        uid\n        sku\n        name\n        url_key\n        small_image { url label }\n      }\n      prices {\n        price { value currency }\n        row_total { value currency }\n      }\n    }\n  }\n": typeof types.CartFieldsFragmentDoc,
    "\n  query Cart($cartId: String!) {\n    cart(cart_id: $cartId) {\n      ...CartFields\n    }\n  }\n": typeof types.CartDocument,
    "\n  query ProductUrlKeyBySku($sku: String!) {\n    products(filter: { sku: { eq: $sku } }, pageSize: 1) {\n      items {\n        url_key\n      }\n    }\n  }\n": typeof types.ProductUrlKeyBySkuDocument,
    "\n  query CategoryUrlPathByUid($uid: String!) {\n    categoryList(filters: { category_uid: { eq: $uid } }) {\n      url_path\n    }\n  }\n": typeof types.CategoryUrlPathByUidDocument,
    "\n  query CategoryPage($urlPath: String!, $pageSize: Int!, $currentPage: Int!) {\n    categoryList(filters: { url_path: { eq: $urlPath } }) {\n      uid\n      name\n      url_path\n      meta_title\n      meta_description\n      description\n    }\n    products(\n      filter: { category_url_path: { eq: $urlPath } }\n      pageSize: $pageSize\n      currentPage: $currentPage\n    ) {\n      total_count\n      page_info {\n        current_page\n        page_size\n        total_pages\n      }\n      items {\n        ...ProductCard\n      }\n    }\n  }\n": typeof types.CategoryPageDocument,
    "\n  query CategoryTree {\n    categoryList {\n      uid\n      children {\n        ...CategoryTreeNode\n        children {\n          ...CategoryTreeNode\n          children {\n            ...CategoryTreeNode\n          }\n        }\n      }\n    }\n  }\n": typeof types.CategoryTreeDocument,
    "\n  fragment CategoryTreeNode on CategoryTree {\n    uid\n    name\n    url_path\n    include_in_menu\n    position\n  }\n": typeof types.CategoryTreeNodeFragmentDoc,
    "\n  fragment ProductPrice on ProductInterface {\n    price_range {\n      minimum_price {\n        regular_price { value currency }\n        final_price { value currency }\n        discount { percent_off }\n      }\n    }\n  }\n": typeof types.ProductPriceFragmentDoc,
    "\n  fragment ProductDetails on ProductInterface {\n    __typename\n    uid\n    sku\n    name\n    url_key\n    stock_status\n    meta_title\n    meta_description\n    description { html }\n    short_description { html }\n    image { url label }\n    media_gallery { url label disabled position }\n    categories { uid name url_path }\n    ...ProductPrice\n  }\n": typeof types.ProductDetailsFragmentDoc,
    "\n  fragment ProductCard on ProductInterface {\n    __typename\n    uid\n    sku\n    name\n    url_key\n    stock_status\n    small_image { url label }\n    ...ProductPrice\n  }\n": typeof types.ProductCardFragmentDoc,
    "\n  query ProductByUrlKey($urlKey: String!) {\n    products(filter: { url_key: { eq: $urlKey } }, pageSize: 1) {\n      items {\n        ...ProductDetails\n      }\n    }\n  }\n": typeof types.ProductByUrlKeyDocument,
    "\n  query ProductUrlKeys($pageSize: Int!) {\n    products(search: \"\", pageSize: $pageSize) {\n      items {\n        url_key\n      }\n    }\n  }\n": typeof types.ProductUrlKeysDocument,
    "\n  query StoreConfig {\n    storeConfig {\n      store_code\n      store_name\n      locale\n      base_currency_code\n    }\n  }\n": typeof types.StoreConfigDocument,
};
const documents: Documents = {
    "\n  mutation AddToCart($cartId: String!, $sku: String!, $quantity: Float!) {\n    addProductsToCart(\n      cartId: $cartId\n      cartItems: [{ sku: $sku, quantity: $quantity }]\n    ) {\n      cart {\n        ...CartFields\n      }\n      user_errors {\n        code\n        message\n      }\n    }\n  }\n": types.AddToCartDocument,
    "\n  mutation CreateGuestCart {\n    createGuestCart {\n      cart {\n        id\n      }\n    }\n  }\n": types.CreateGuestCartDocument,
    "\n  mutation RemoveCartItem($cartId: String!, $itemUid: ID!) {\n    removeItemFromCart(input: { cart_id: $cartId, cart_item_uid: $itemUid }) {\n      cart {\n        ...CartFields\n      }\n    }\n  }\n": types.RemoveCartItemDocument,
    "\n  mutation UpdateCartItem($cartId: String!, $itemUid: ID!, $quantity: Float!) {\n    updateCartItems(\n      input: {\n        cart_id: $cartId\n        cart_items: [{ cart_item_uid: $itemUid, quantity: $quantity }]\n      }\n    ) {\n      cart {\n        ...CartFields\n      }\n    }\n  }\n": types.UpdateCartItemDocument,
    "\n  fragment CartFields on Cart {\n    total_quantity\n    prices {\n      subtotal_excluding_tax { value currency }\n      grand_total { value currency }\n    }\n    items {\n      uid\n      quantity\n      product {\n        uid\n        sku\n        name\n        url_key\n        small_image { url label }\n      }\n      prices {\n        price { value currency }\n        row_total { value currency }\n      }\n    }\n  }\n": types.CartFieldsFragmentDoc,
    "\n  query Cart($cartId: String!) {\n    cart(cart_id: $cartId) {\n      ...CartFields\n    }\n  }\n": types.CartDocument,
    "\n  query ProductUrlKeyBySku($sku: String!) {\n    products(filter: { sku: { eq: $sku } }, pageSize: 1) {\n      items {\n        url_key\n      }\n    }\n  }\n": types.ProductUrlKeyBySkuDocument,
    "\n  query CategoryUrlPathByUid($uid: String!) {\n    categoryList(filters: { category_uid: { eq: $uid } }) {\n      url_path\n    }\n  }\n": types.CategoryUrlPathByUidDocument,
    "\n  query CategoryPage($urlPath: String!, $pageSize: Int!, $currentPage: Int!) {\n    categoryList(filters: { url_path: { eq: $urlPath } }) {\n      uid\n      name\n      url_path\n      meta_title\n      meta_description\n      description\n    }\n    products(\n      filter: { category_url_path: { eq: $urlPath } }\n      pageSize: $pageSize\n      currentPage: $currentPage\n    ) {\n      total_count\n      page_info {\n        current_page\n        page_size\n        total_pages\n      }\n      items {\n        ...ProductCard\n      }\n    }\n  }\n": types.CategoryPageDocument,
    "\n  query CategoryTree {\n    categoryList {\n      uid\n      children {\n        ...CategoryTreeNode\n        children {\n          ...CategoryTreeNode\n          children {\n            ...CategoryTreeNode\n          }\n        }\n      }\n    }\n  }\n": types.CategoryTreeDocument,
    "\n  fragment CategoryTreeNode on CategoryTree {\n    uid\n    name\n    url_path\n    include_in_menu\n    position\n  }\n": types.CategoryTreeNodeFragmentDoc,
    "\n  fragment ProductPrice on ProductInterface {\n    price_range {\n      minimum_price {\n        regular_price { value currency }\n        final_price { value currency }\n        discount { percent_off }\n      }\n    }\n  }\n": types.ProductPriceFragmentDoc,
    "\n  fragment ProductDetails on ProductInterface {\n    __typename\n    uid\n    sku\n    name\n    url_key\n    stock_status\n    meta_title\n    meta_description\n    description { html }\n    short_description { html }\n    image { url label }\n    media_gallery { url label disabled position }\n    categories { uid name url_path }\n    ...ProductPrice\n  }\n": types.ProductDetailsFragmentDoc,
    "\n  fragment ProductCard on ProductInterface {\n    __typename\n    uid\n    sku\n    name\n    url_key\n    stock_status\n    small_image { url label }\n    ...ProductPrice\n  }\n": types.ProductCardFragmentDoc,
    "\n  query ProductByUrlKey($urlKey: String!) {\n    products(filter: { url_key: { eq: $urlKey } }, pageSize: 1) {\n      items {\n        ...ProductDetails\n      }\n    }\n  }\n": types.ProductByUrlKeyDocument,
    "\n  query ProductUrlKeys($pageSize: Int!) {\n    products(search: \"\", pageSize: $pageSize) {\n      items {\n        url_key\n      }\n    }\n  }\n": types.ProductUrlKeysDocument,
    "\n  query StoreConfig {\n    storeConfig {\n      store_code\n      store_name\n      locale\n      base_currency_code\n    }\n  }\n": types.StoreConfigDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation AddToCart($cartId: String!, $sku: String!, $quantity: Float!) {\n    addProductsToCart(\n      cartId: $cartId\n      cartItems: [{ sku: $sku, quantity: $quantity }]\n    ) {\n      cart {\n        ...CartFields\n      }\n      user_errors {\n        code\n        message\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation AddToCart($cartId: String!, $sku: String!, $quantity: Float!) {\n    addProductsToCart(\n      cartId: $cartId\n      cartItems: [{ sku: $sku, quantity: $quantity }]\n    ) {\n      cart {\n        ...CartFields\n      }\n      user_errors {\n        code\n        message\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateGuestCart {\n    createGuestCart {\n      cart {\n        id\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation CreateGuestCart {\n    createGuestCart {\n      cart {\n        id\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation RemoveCartItem($cartId: String!, $itemUid: ID!) {\n    removeItemFromCart(input: { cart_id: $cartId, cart_item_uid: $itemUid }) {\n      cart {\n        ...CartFields\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation RemoveCartItem($cartId: String!, $itemUid: ID!) {\n    removeItemFromCart(input: { cart_id: $cartId, cart_item_uid: $itemUid }) {\n      cart {\n        ...CartFields\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateCartItem($cartId: String!, $itemUid: ID!, $quantity: Float!) {\n    updateCartItems(\n      input: {\n        cart_id: $cartId\n        cart_items: [{ cart_item_uid: $itemUid, quantity: $quantity }]\n      }\n    ) {\n      cart {\n        ...CartFields\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateCartItem($cartId: String!, $itemUid: ID!, $quantity: Float!) {\n    updateCartItems(\n      input: {\n        cart_id: $cartId\n        cart_items: [{ cart_item_uid: $itemUid, quantity: $quantity }]\n      }\n    ) {\n      cart {\n        ...CartFields\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment CartFields on Cart {\n    total_quantity\n    prices {\n      subtotal_excluding_tax { value currency }\n      grand_total { value currency }\n    }\n    items {\n      uid\n      quantity\n      product {\n        uid\n        sku\n        name\n        url_key\n        small_image { url label }\n      }\n      prices {\n        price { value currency }\n        row_total { value currency }\n      }\n    }\n  }\n"): (typeof documents)["\n  fragment CartFields on Cart {\n    total_quantity\n    prices {\n      subtotal_excluding_tax { value currency }\n      grand_total { value currency }\n    }\n    items {\n      uid\n      quantity\n      product {\n        uid\n        sku\n        name\n        url_key\n        small_image { url label }\n      }\n      prices {\n        price { value currency }\n        row_total { value currency }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Cart($cartId: String!) {\n    cart(cart_id: $cartId) {\n      ...CartFields\n    }\n  }\n"): (typeof documents)["\n  query Cart($cartId: String!) {\n    cart(cart_id: $cartId) {\n      ...CartFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ProductUrlKeyBySku($sku: String!) {\n    products(filter: { sku: { eq: $sku } }, pageSize: 1) {\n      items {\n        url_key\n      }\n    }\n  }\n"): (typeof documents)["\n  query ProductUrlKeyBySku($sku: String!) {\n    products(filter: { sku: { eq: $sku } }, pageSize: 1) {\n      items {\n        url_key\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CategoryUrlPathByUid($uid: String!) {\n    categoryList(filters: { category_uid: { eq: $uid } }) {\n      url_path\n    }\n  }\n"): (typeof documents)["\n  query CategoryUrlPathByUid($uid: String!) {\n    categoryList(filters: { category_uid: { eq: $uid } }) {\n      url_path\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CategoryPage($urlPath: String!, $pageSize: Int!, $currentPage: Int!) {\n    categoryList(filters: { url_path: { eq: $urlPath } }) {\n      uid\n      name\n      url_path\n      meta_title\n      meta_description\n      description\n    }\n    products(\n      filter: { category_url_path: { eq: $urlPath } }\n      pageSize: $pageSize\n      currentPage: $currentPage\n    ) {\n      total_count\n      page_info {\n        current_page\n        page_size\n        total_pages\n      }\n      items {\n        ...ProductCard\n      }\n    }\n  }\n"): (typeof documents)["\n  query CategoryPage($urlPath: String!, $pageSize: Int!, $currentPage: Int!) {\n    categoryList(filters: { url_path: { eq: $urlPath } }) {\n      uid\n      name\n      url_path\n      meta_title\n      meta_description\n      description\n    }\n    products(\n      filter: { category_url_path: { eq: $urlPath } }\n      pageSize: $pageSize\n      currentPage: $currentPage\n    ) {\n      total_count\n      page_info {\n        current_page\n        page_size\n        total_pages\n      }\n      items {\n        ...ProductCard\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CategoryTree {\n    categoryList {\n      uid\n      children {\n        ...CategoryTreeNode\n        children {\n          ...CategoryTreeNode\n          children {\n            ...CategoryTreeNode\n          }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query CategoryTree {\n    categoryList {\n      uid\n      children {\n        ...CategoryTreeNode\n        children {\n          ...CategoryTreeNode\n          children {\n            ...CategoryTreeNode\n          }\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment CategoryTreeNode on CategoryTree {\n    uid\n    name\n    url_path\n    include_in_menu\n    position\n  }\n"): (typeof documents)["\n  fragment CategoryTreeNode on CategoryTree {\n    uid\n    name\n    url_path\n    include_in_menu\n    position\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment ProductPrice on ProductInterface {\n    price_range {\n      minimum_price {\n        regular_price { value currency }\n        final_price { value currency }\n        discount { percent_off }\n      }\n    }\n  }\n"): (typeof documents)["\n  fragment ProductPrice on ProductInterface {\n    price_range {\n      minimum_price {\n        regular_price { value currency }\n        final_price { value currency }\n        discount { percent_off }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment ProductDetails on ProductInterface {\n    __typename\n    uid\n    sku\n    name\n    url_key\n    stock_status\n    meta_title\n    meta_description\n    description { html }\n    short_description { html }\n    image { url label }\n    media_gallery { url label disabled position }\n    categories { uid name url_path }\n    ...ProductPrice\n  }\n"): (typeof documents)["\n  fragment ProductDetails on ProductInterface {\n    __typename\n    uid\n    sku\n    name\n    url_key\n    stock_status\n    meta_title\n    meta_description\n    description { html }\n    short_description { html }\n    image { url label }\n    media_gallery { url label disabled position }\n    categories { uid name url_path }\n    ...ProductPrice\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment ProductCard on ProductInterface {\n    __typename\n    uid\n    sku\n    name\n    url_key\n    stock_status\n    small_image { url label }\n    ...ProductPrice\n  }\n"): (typeof documents)["\n  fragment ProductCard on ProductInterface {\n    __typename\n    uid\n    sku\n    name\n    url_key\n    stock_status\n    small_image { url label }\n    ...ProductPrice\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ProductByUrlKey($urlKey: String!) {\n    products(filter: { url_key: { eq: $urlKey } }, pageSize: 1) {\n      items {\n        ...ProductDetails\n      }\n    }\n  }\n"): (typeof documents)["\n  query ProductByUrlKey($urlKey: String!) {\n    products(filter: { url_key: { eq: $urlKey } }, pageSize: 1) {\n      items {\n        ...ProductDetails\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ProductUrlKeys($pageSize: Int!) {\n    products(search: \"\", pageSize: $pageSize) {\n      items {\n        url_key\n      }\n    }\n  }\n"): (typeof documents)["\n  query ProductUrlKeys($pageSize: Int!) {\n    products(search: \"\", pageSize: $pageSize) {\n      items {\n        url_key\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query StoreConfig {\n    storeConfig {\n      store_code\n      store_name\n      locale\n      base_currency_code\n    }\n  }\n"): (typeof documents)["\n  query StoreConfig {\n    storeConfig {\n      store_code\n      store_name\n      locale\n      base_currency_code\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;