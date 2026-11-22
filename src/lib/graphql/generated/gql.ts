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
    "\n  query AddressConfig {\n    countries {\n      id\n      full_name_locale\n      available_regions {\n        id\n        name\n      }\n    }\n    storeConfig {\n      default_country\n      countries_with_required_region\n      optional_zip_countries\n    }\n  }\n": typeof types.AddressConfigDocument,
    "\n  fragment CustomerAddressFields on CustomerAddress {\n    id\n    firstname\n    lastname\n    telephone\n    street\n    building_number\n    floor_number\n    apartment_number\n    mark\n    city\n    region {\n      region_id\n      region\n    }\n    postcode\n    country_code\n    default_shipping\n    default_billing\n  }\n": typeof types.CustomerAddressFieldsFragmentDoc,
    "\n  mutation AddToCart($cartId: String!, $sku: String!, $quantity: Float!) {\n    addProductsToCart(\n      cartId: $cartId\n      cartItems: [{ sku: $sku, quantity: $quantity }]\n    ) {\n      cart {\n        ...CartFields\n      }\n      user_errors {\n        code\n        message\n      }\n    }\n  }\n": typeof types.AddToCartDocument,
    "\n  mutation CreateGuestCart {\n    createGuestCart {\n      cart {\n        id\n      }\n    }\n  }\n": typeof types.CreateGuestCartDocument,
    "\n  mutation RemoveCartItem($cartId: String!, $itemUid: ID!) {\n    removeItemFromCart(input: { cart_id: $cartId, cart_item_uid: $itemUid }) {\n      cart {\n        ...CartFields\n      }\n    }\n  }\n": typeof types.RemoveCartItemDocument,
    "\n  mutation UpdateCartItem($cartId: String!, $itemUid: ID!, $quantity: Float!) {\n    updateCartItems(\n      input: {\n        cart_id: $cartId\n        cart_items: [{ cart_item_uid: $itemUid, quantity: $quantity }]\n      }\n    ) {\n      cart {\n        ...CartFields\n      }\n    }\n  }\n": typeof types.UpdateCartItemDocument,
    "\n  fragment CartFields on Cart {\n    total_quantity\n    prices {\n      subtotal_excluding_tax { value currency }\n      grand_total { value currency }\n    }\n    items {\n      uid\n      quantity\n      product {\n        uid\n        sku\n        name\n        url_key\n        image { url label }\n      }\n      prices {\n        price { value currency }\n        row_total { value currency }\n      }\n    }\n  }\n": typeof types.CartFieldsFragmentDoc,
    "\n  query Cart($cartId: String!) {\n    cart(cart_id: $cartId) {\n      ...CartFields\n    }\n  }\n": typeof types.CartDocument,
    "\n  query ProductUrlKeyBySku($sku: String!) {\n    products(filter: { sku: { eq: $sku } }, pageSize: 1) {\n      items {\n        url_key\n      }\n    }\n  }\n": typeof types.ProductUrlKeyBySkuDocument,
    "\n  query CategoryUrlPathByUid($uid: String!) {\n    categoryList(filters: { category_uid: { eq: $uid } }) {\n      url_path\n    }\n  }\n": typeof types.CategoryUrlPathByUidDocument,
    "\n  query CategoryPage($urlPath: String!, $pageSize: Int!, $currentPage: Int!) {\n    categoryList(filters: { url_path: { eq: $urlPath } }) {\n      uid\n      name\n      url_path\n      meta_title\n      meta_description\n      description\n      breadcrumbs {\n        category_uid\n        category_name\n        category_url_path\n      }\n      children {\n        uid\n        name\n        url_path\n        include_in_menu\n        position\n      }\n    }\n    products(\n      filter: { category_url_path: { eq: $urlPath } }\n      pageSize: $pageSize\n      currentPage: $currentPage\n    ) {\n      total_count\n      page_info {\n        current_page\n        page_size\n        total_pages\n      }\n      items {\n        ...ProductCard\n      }\n    }\n  }\n": typeof types.CategoryPageDocument,
    "\n  query CategoryTree {\n    categoryList {\n      uid\n      children {\n        ...CategoryTreeNode\n        children {\n          ...CategoryTreeNode\n          children {\n            ...CategoryTreeNode\n          }\n        }\n      }\n    }\n  }\n": typeof types.CategoryTreeDocument,
    "\n  fragment CategoryTreeNode on CategoryTree {\n    uid\n    name\n    url_path\n    include_in_menu\n    position\n  }\n": typeof types.CategoryTreeNodeFragmentDoc,
    "\n  fragment ProductPrice on ProductInterface {\n    price_range {\n      minimum_price {\n        regular_price { value currency }\n        final_price { value currency }\n        discount { percent_off }\n      }\n    }\n  }\n": typeof types.ProductPriceFragmentDoc,
    "\n  fragment ProductDetails on ProductInterface {\n    __typename\n    uid\n    sku\n    name\n    url_key\n    stock_status\n    meta_title\n    meta_description\n    description { html }\n    short_description { html }\n    image { url label }\n    media_gallery { url label disabled position }\n    categories { uid name url_path }\n    ...ProductPrice\n  }\n": typeof types.ProductDetailsFragmentDoc,
    "\n  fragment ProductCard on ProductInterface {\n    __typename\n    uid\n    sku\n    name\n    url_key\n    stock_status\n    # small_image returns a broken relative path on this instance; image is\n    # absolute and already resized by Magento.\n    image { url label }\n    ...ProductPrice\n  }\n": typeof types.ProductCardFragmentDoc,
    "\n  query ProductByUrlKey($urlKey: String!) {\n    products(filter: { url_key: { eq: $urlKey } }, pageSize: 1) {\n      items {\n        ...ProductDetails\n      }\n    }\n  }\n": typeof types.ProductByUrlKeyDocument,
    "\n  query ProductUrlKeys($pageSize: Int!) {\n    products(search: \"\", pageSize: $pageSize) {\n      items {\n        url_key\n      }\n    }\n  }\n": typeof types.ProductUrlKeysDocument,
    "\n  mutation PlaceOrder($cartId: String!) {\n    placeOrder(input: { cart_id: $cartId }) {\n      orderV2 {\n        number\n      }\n      errors {\n        code\n        message\n      }\n    }\n  }\n": typeof types.PlaceOrderDocument,
    "\n  mutation SetPaymentMethod($cartId: String!, $code: String!) {\n    setBillingAddressOnCart(\n      input: { cart_id: $cartId, billing_address: { same_as_shipping: true } }\n    ) {\n      cart {\n        email\n      }\n    }\n    setPaymentMethodOnCart(\n      input: { cart_id: $cartId, payment_method: { code: $code } }\n    ) {\n      cart {\n        ...CheckoutCartFields\n      }\n    }\n  }\n": typeof types.SetPaymentMethodDocument,
    "\n  mutation SetShippingAddress($cartId: String!, $shippingAddress: ShippingAddressInput!) {\n    setShippingAddressesOnCart(\n      input: { cart_id: $cartId, shipping_addresses: [$shippingAddress] }\n    ) {\n      cart {\n        ...CheckoutCartFields\n      }\n    }\n  }\n": typeof types.SetShippingAddressDocument,
    "\n  mutation SetShippingDetails(\n    $cartId: String!\n    $email: String!\n    $address: CartAddressInput!\n  ) {\n    setGuestEmailOnCart(input: { cart_id: $cartId, email: $email }) {\n      cart {\n        email\n      }\n    }\n    setShippingAddressesOnCart(\n      input: { cart_id: $cartId, shipping_addresses: [{ address: $address }] }\n    ) {\n      cart {\n        ...CheckoutCartFields\n      }\n    }\n  }\n": typeof types.SetShippingDetailsDocument,
    "\n  mutation SetShippingMethod(\n    $cartId: String!\n    $carrierCode: String!\n    $methodCode: String!\n  ) {\n    setShippingMethodsOnCart(\n      input: {\n        cart_id: $cartId\n        shipping_methods: [{ carrier_code: $carrierCode, method_code: $methodCode }]\n      }\n    ) {\n      cart {\n        ...CheckoutCartFields\n      }\n    }\n  }\n": typeof types.SetShippingMethodDocument,
    "\n  fragment CheckoutCartFields on Cart {\n    email\n    total_quantity\n    items {\n      uid\n      quantity\n      product {\n        uid\n        name\n        image { url label }\n      }\n      prices {\n        row_total { value currency }\n      }\n    }\n    shipping_addresses {\n      firstname\n      lastname\n      street\n      city\n      postcode\n      telephone\n      country { code }\n      region { region_id }\n      available_shipping_methods {\n        carrier_code\n        method_code\n        carrier_title\n        method_title\n        amount { value currency }\n        available\n      }\n      selected_shipping_method {\n        carrier_code\n        method_code\n      }\n    }\n    available_payment_methods {\n      code\n      title\n    }\n    selected_payment_method {\n      code\n    }\n    prices {\n      subtotal_excluding_tax { value currency }\n      grand_total { value currency }\n    }\n  }\n": typeof types.CheckoutCartFieldsFragmentDoc,
    "\n  query CheckoutCart($cartId: String!) {\n    cart(cart_id: $cartId) {\n      ...CheckoutCartFields\n    }\n  }\n": typeof types.CheckoutCartDocument,
    "\n  query CmsPage($identifier: String!) {\n    cmsPage(identifier: $identifier) {\n      identifier\n      title\n      content_heading\n      content\n      meta_title\n      meta_description\n    }\n  }\n": typeof types.CmsPageDocument,
    "\n  query CmsHomeIdentifier {\n    storeConfig {\n      cms_home_page\n    }\n  }\n": typeof types.CmsHomeIdentifierDocument,
    "\n  mutation CreateCustomerAddress($input: CustomerAddressInput!) {\n    createCustomerAddress(input: $input) {\n      ...CustomerAddressFields\n    }\n  }\n": typeof types.CreateCustomerAddressDocument,
    "\n  mutation UpdateCustomerAddress($id: Int!, $input: CustomerAddressInput!) {\n    updateCustomerAddress(id: $id, input: $input) {\n      ...CustomerAddressFields\n    }\n  }\n": typeof types.UpdateCustomerAddressDocument,
    "\n  mutation DeleteCustomerAddress($id: Int!) {\n    deleteCustomerAddress(id: $id)\n  }\n": typeof types.DeleteCustomerAddressDocument,
    "\n  mutation GenerateCustomerToken($email: String!, $password: String!) {\n    generateCustomerToken(email: $email, password: $password) {\n      token\n    }\n  }\n": typeof types.GenerateCustomerTokenDocument,
    "\n  mutation RevokeCustomerToken {\n    revokeCustomerToken {\n      result\n    }\n  }\n": typeof types.RevokeCustomerTokenDocument,
    "\n  mutation CreateCustomer($input: CustomerCreateInput!) {\n    createCustomerV2(input: $input) {\n      customer {\n        email\n      }\n    }\n  }\n": typeof types.CreateCustomerDocument,
    "\n  query IsEmailAvailable($email: String!) {\n    isEmailAvailable(email: $email) {\n      is_email_available\n    }\n  }\n": typeof types.IsEmailAvailableDocument,
    "\n  query CustomerCartId {\n    customerCart {\n      id\n    }\n  }\n": typeof types.CustomerCartIdDocument,
    "\n  mutation MergeCarts($source: String!, $destination: String!) {\n    mergeCarts(source_cart_id: $source, destination_cart_id: $destination) {\n      total_quantity\n    }\n  }\n": typeof types.MergeCartsDocument,
    "\n  query PasswordRules {\n    storeConfig {\n      minimum_password_length\n      required_character_classes_number\n    }\n  }\n": typeof types.PasswordRulesDocument,
    "\n  mutation RequestPasswordReset($email: String!) {\n    requestPasswordResetEmail(email: $email)\n  }\n": typeof types.RequestPasswordResetDocument,
    "\n  mutation ResetPassword($email: String!, $token: String!, $password: String!) {\n    resetPassword(email: $email, resetPasswordToken: $token, newPassword: $password)\n  }\n": typeof types.ResetPasswordDocument,
    "\n  mutation UpdateCustomerName($firstname: String!, $lastname: String!) {\n    updateCustomerV2(input: { firstname: $firstname, lastname: $lastname }) {\n      customer {\n        firstname\n        lastname\n      }\n    }\n  }\n": typeof types.UpdateCustomerNameDocument,
    "\n  mutation ChangeCustomerPassword($currentPassword: String!, $newPassword: String!) {\n    changeCustomerPassword(currentPassword: $currentPassword, newPassword: $newPassword) {\n      email\n    }\n  }\n": typeof types.ChangeCustomerPasswordDocument,
    "\n  query CustomerAddresses {\n    customer {\n      addresses {\n        ...CustomerAddressFields\n      }\n    }\n  }\n": typeof types.CustomerAddressesDocument,
    "\n  query CustomerSummary {\n    customer {\n      firstname\n    }\n  }\n": typeof types.CustomerSummaryDocument,
    "\n  query CustomerAccount {\n    customer {\n      firstname\n      lastname\n      email\n      orders(pageSize: 10, sort: { sort_field: CREATED_AT, sort_direction: DESC }) {\n        items {\n          id\n          number\n          order_date\n          status\n          total {\n            grand_total {\n              value\n              currency\n            }\n          }\n        }\n      }\n    }\n  }\n": typeof types.CustomerAccountDocument,
    "\n  fragment OrderAddressFields on OrderAddress {\n    firstname\n    lastname\n    street\n    city\n    region\n    postcode\n    country_code\n    telephone\n  }\n": typeof types.OrderAddressFieldsFragmentDoc,
    "\n  query CustomerOrder($number: String!) {\n    customer {\n      orders(filter: { number: { eq: $number } }) {\n        items {\n          id\n          number\n          order_date\n          status\n          shipping_method\n          payment_methods {\n            name\n          }\n          shipping_address {\n            ...OrderAddressFields\n          }\n          items {\n            id\n            product_name\n            product_sku\n            product_url_key\n            quantity_ordered\n            product_sale_price {\n              value\n              currency\n            }\n          }\n          total {\n            subtotal { value currency }\n            total_shipping { value currency }\n            grand_total { value currency }\n          }\n        }\n      }\n    }\n  }\n": typeof types.CustomerOrderDocument,
    "\n  query SearchProducts($search: String!, $pageSize: Int!, $currentPage: Int!) {\n    products(search: $search, pageSize: $pageSize, currentPage: $currentPage) {\n      total_count\n      page_info {\n        current_page\n        total_pages\n      }\n      items {\n        ...ProductCard\n      }\n    }\n  }\n": typeof types.SearchProductsDocument,
    "\n  mutation AddToWishlist($wishlistId: ID!, $sku: String!) {\n    addProductsToWishlist(wishlistId: $wishlistId, wishlistItems: [{ sku: $sku, quantity: 1 }]) {\n      wishlist {\n        ...WishlistFields\n      }\n      user_errors {\n        code\n        message\n      }\n    }\n  }\n": typeof types.AddToWishlistDocument,
    "\n  mutation RemoveFromWishlist($wishlistId: ID!, $itemId: ID!) {\n    removeProductsFromWishlist(wishlistId: $wishlistId, wishlistItemsIds: [$itemId]) {\n      wishlist {\n        ...WishlistFields\n      }\n    }\n  }\n": typeof types.RemoveFromWishlistDocument,
    "\n  fragment WishlistFields on Wishlist {\n    id\n    items_count\n    items_v2(pageSize: 100) {\n      items {\n        id\n        product {\n          uid\n          sku\n          name\n          url_key\n          stock_status\n          ...ProductPrice\n        }\n      }\n    }\n  }\n": typeof types.WishlistFieldsFragmentDoc,
    "\n  query Wishlist {\n    customer {\n      wishlists {\n        ...WishlistFields\n      }\n    }\n  }\n": typeof types.WishlistDocument,
    "\n  query WishlistConfig {\n    storeConfig {\n      magento_wishlist_general_is_enabled\n    }\n  }\n": typeof types.WishlistConfigDocument,
    "\n  query AvailableStores {\n    availableStores(useCurrentGroup: true) {\n      store_code\n      store_name\n      store_group_name\n      locale\n      is_default_store\n      store_sort_order\n      timezone\n    }\n  }\n": typeof types.AvailableStoresDocument,
    "\n  query StoreBranding {\n    storeConfig {\n      default_title\n      title_prefix\n      title_suffix\n      copyright\n    }\n  }\n": typeof types.StoreBrandingDocument,
};
const documents: Documents = {
    "\n  query AddressConfig {\n    countries {\n      id\n      full_name_locale\n      available_regions {\n        id\n        name\n      }\n    }\n    storeConfig {\n      default_country\n      countries_with_required_region\n      optional_zip_countries\n    }\n  }\n": types.AddressConfigDocument,
    "\n  fragment CustomerAddressFields on CustomerAddress {\n    id\n    firstname\n    lastname\n    telephone\n    street\n    building_number\n    floor_number\n    apartment_number\n    mark\n    city\n    region {\n      region_id\n      region\n    }\n    postcode\n    country_code\n    default_shipping\n    default_billing\n  }\n": types.CustomerAddressFieldsFragmentDoc,
    "\n  mutation AddToCart($cartId: String!, $sku: String!, $quantity: Float!) {\n    addProductsToCart(\n      cartId: $cartId\n      cartItems: [{ sku: $sku, quantity: $quantity }]\n    ) {\n      cart {\n        ...CartFields\n      }\n      user_errors {\n        code\n        message\n      }\n    }\n  }\n": types.AddToCartDocument,
    "\n  mutation CreateGuestCart {\n    createGuestCart {\n      cart {\n        id\n      }\n    }\n  }\n": types.CreateGuestCartDocument,
    "\n  mutation RemoveCartItem($cartId: String!, $itemUid: ID!) {\n    removeItemFromCart(input: { cart_id: $cartId, cart_item_uid: $itemUid }) {\n      cart {\n        ...CartFields\n      }\n    }\n  }\n": types.RemoveCartItemDocument,
    "\n  mutation UpdateCartItem($cartId: String!, $itemUid: ID!, $quantity: Float!) {\n    updateCartItems(\n      input: {\n        cart_id: $cartId\n        cart_items: [{ cart_item_uid: $itemUid, quantity: $quantity }]\n      }\n    ) {\n      cart {\n        ...CartFields\n      }\n    }\n  }\n": types.UpdateCartItemDocument,
    "\n  fragment CartFields on Cart {\n    total_quantity\n    prices {\n      subtotal_excluding_tax { value currency }\n      grand_total { value currency }\n    }\n    items {\n      uid\n      quantity\n      product {\n        uid\n        sku\n        name\n        url_key\n        image { url label }\n      }\n      prices {\n        price { value currency }\n        row_total { value currency }\n      }\n    }\n  }\n": types.CartFieldsFragmentDoc,
    "\n  query Cart($cartId: String!) {\n    cart(cart_id: $cartId) {\n      ...CartFields\n    }\n  }\n": types.CartDocument,
    "\n  query ProductUrlKeyBySku($sku: String!) {\n    products(filter: { sku: { eq: $sku } }, pageSize: 1) {\n      items {\n        url_key\n      }\n    }\n  }\n": types.ProductUrlKeyBySkuDocument,
    "\n  query CategoryUrlPathByUid($uid: String!) {\n    categoryList(filters: { category_uid: { eq: $uid } }) {\n      url_path\n    }\n  }\n": types.CategoryUrlPathByUidDocument,
    "\n  query CategoryPage($urlPath: String!, $pageSize: Int!, $currentPage: Int!) {\n    categoryList(filters: { url_path: { eq: $urlPath } }) {\n      uid\n      name\n      url_path\n      meta_title\n      meta_description\n      description\n      breadcrumbs {\n        category_uid\n        category_name\n        category_url_path\n      }\n      children {\n        uid\n        name\n        url_path\n        include_in_menu\n        position\n      }\n    }\n    products(\n      filter: { category_url_path: { eq: $urlPath } }\n      pageSize: $pageSize\n      currentPage: $currentPage\n    ) {\n      total_count\n      page_info {\n        current_page\n        page_size\n        total_pages\n      }\n      items {\n        ...ProductCard\n      }\n    }\n  }\n": types.CategoryPageDocument,
    "\n  query CategoryTree {\n    categoryList {\n      uid\n      children {\n        ...CategoryTreeNode\n        children {\n          ...CategoryTreeNode\n          children {\n            ...CategoryTreeNode\n          }\n        }\n      }\n    }\n  }\n": types.CategoryTreeDocument,
    "\n  fragment CategoryTreeNode on CategoryTree {\n    uid\n    name\n    url_path\n    include_in_menu\n    position\n  }\n": types.CategoryTreeNodeFragmentDoc,
    "\n  fragment ProductPrice on ProductInterface {\n    price_range {\n      minimum_price {\n        regular_price { value currency }\n        final_price { value currency }\n        discount { percent_off }\n      }\n    }\n  }\n": types.ProductPriceFragmentDoc,
    "\n  fragment ProductDetails on ProductInterface {\n    __typename\n    uid\n    sku\n    name\n    url_key\n    stock_status\n    meta_title\n    meta_description\n    description { html }\n    short_description { html }\n    image { url label }\n    media_gallery { url label disabled position }\n    categories { uid name url_path }\n    ...ProductPrice\n  }\n": types.ProductDetailsFragmentDoc,
    "\n  fragment ProductCard on ProductInterface {\n    __typename\n    uid\n    sku\n    name\n    url_key\n    stock_status\n    # small_image returns a broken relative path on this instance; image is\n    # absolute and already resized by Magento.\n    image { url label }\n    ...ProductPrice\n  }\n": types.ProductCardFragmentDoc,
    "\n  query ProductByUrlKey($urlKey: String!) {\n    products(filter: { url_key: { eq: $urlKey } }, pageSize: 1) {\n      items {\n        ...ProductDetails\n      }\n    }\n  }\n": types.ProductByUrlKeyDocument,
    "\n  query ProductUrlKeys($pageSize: Int!) {\n    products(search: \"\", pageSize: $pageSize) {\n      items {\n        url_key\n      }\n    }\n  }\n": types.ProductUrlKeysDocument,
    "\n  mutation PlaceOrder($cartId: String!) {\n    placeOrder(input: { cart_id: $cartId }) {\n      orderV2 {\n        number\n      }\n      errors {\n        code\n        message\n      }\n    }\n  }\n": types.PlaceOrderDocument,
    "\n  mutation SetPaymentMethod($cartId: String!, $code: String!) {\n    setBillingAddressOnCart(\n      input: { cart_id: $cartId, billing_address: { same_as_shipping: true } }\n    ) {\n      cart {\n        email\n      }\n    }\n    setPaymentMethodOnCart(\n      input: { cart_id: $cartId, payment_method: { code: $code } }\n    ) {\n      cart {\n        ...CheckoutCartFields\n      }\n    }\n  }\n": types.SetPaymentMethodDocument,
    "\n  mutation SetShippingAddress($cartId: String!, $shippingAddress: ShippingAddressInput!) {\n    setShippingAddressesOnCart(\n      input: { cart_id: $cartId, shipping_addresses: [$shippingAddress] }\n    ) {\n      cart {\n        ...CheckoutCartFields\n      }\n    }\n  }\n": types.SetShippingAddressDocument,
    "\n  mutation SetShippingDetails(\n    $cartId: String!\n    $email: String!\n    $address: CartAddressInput!\n  ) {\n    setGuestEmailOnCart(input: { cart_id: $cartId, email: $email }) {\n      cart {\n        email\n      }\n    }\n    setShippingAddressesOnCart(\n      input: { cart_id: $cartId, shipping_addresses: [{ address: $address }] }\n    ) {\n      cart {\n        ...CheckoutCartFields\n      }\n    }\n  }\n": types.SetShippingDetailsDocument,
    "\n  mutation SetShippingMethod(\n    $cartId: String!\n    $carrierCode: String!\n    $methodCode: String!\n  ) {\n    setShippingMethodsOnCart(\n      input: {\n        cart_id: $cartId\n        shipping_methods: [{ carrier_code: $carrierCode, method_code: $methodCode }]\n      }\n    ) {\n      cart {\n        ...CheckoutCartFields\n      }\n    }\n  }\n": types.SetShippingMethodDocument,
    "\n  fragment CheckoutCartFields on Cart {\n    email\n    total_quantity\n    items {\n      uid\n      quantity\n      product {\n        uid\n        name\n        image { url label }\n      }\n      prices {\n        row_total { value currency }\n      }\n    }\n    shipping_addresses {\n      firstname\n      lastname\n      street\n      city\n      postcode\n      telephone\n      country { code }\n      region { region_id }\n      available_shipping_methods {\n        carrier_code\n        method_code\n        carrier_title\n        method_title\n        amount { value currency }\n        available\n      }\n      selected_shipping_method {\n        carrier_code\n        method_code\n      }\n    }\n    available_payment_methods {\n      code\n      title\n    }\n    selected_payment_method {\n      code\n    }\n    prices {\n      subtotal_excluding_tax { value currency }\n      grand_total { value currency }\n    }\n  }\n": types.CheckoutCartFieldsFragmentDoc,
    "\n  query CheckoutCart($cartId: String!) {\n    cart(cart_id: $cartId) {\n      ...CheckoutCartFields\n    }\n  }\n": types.CheckoutCartDocument,
    "\n  query CmsPage($identifier: String!) {\n    cmsPage(identifier: $identifier) {\n      identifier\n      title\n      content_heading\n      content\n      meta_title\n      meta_description\n    }\n  }\n": types.CmsPageDocument,
    "\n  query CmsHomeIdentifier {\n    storeConfig {\n      cms_home_page\n    }\n  }\n": types.CmsHomeIdentifierDocument,
    "\n  mutation CreateCustomerAddress($input: CustomerAddressInput!) {\n    createCustomerAddress(input: $input) {\n      ...CustomerAddressFields\n    }\n  }\n": types.CreateCustomerAddressDocument,
    "\n  mutation UpdateCustomerAddress($id: Int!, $input: CustomerAddressInput!) {\n    updateCustomerAddress(id: $id, input: $input) {\n      ...CustomerAddressFields\n    }\n  }\n": types.UpdateCustomerAddressDocument,
    "\n  mutation DeleteCustomerAddress($id: Int!) {\n    deleteCustomerAddress(id: $id)\n  }\n": types.DeleteCustomerAddressDocument,
    "\n  mutation GenerateCustomerToken($email: String!, $password: String!) {\n    generateCustomerToken(email: $email, password: $password) {\n      token\n    }\n  }\n": types.GenerateCustomerTokenDocument,
    "\n  mutation RevokeCustomerToken {\n    revokeCustomerToken {\n      result\n    }\n  }\n": types.RevokeCustomerTokenDocument,
    "\n  mutation CreateCustomer($input: CustomerCreateInput!) {\n    createCustomerV2(input: $input) {\n      customer {\n        email\n      }\n    }\n  }\n": types.CreateCustomerDocument,
    "\n  query IsEmailAvailable($email: String!) {\n    isEmailAvailable(email: $email) {\n      is_email_available\n    }\n  }\n": types.IsEmailAvailableDocument,
    "\n  query CustomerCartId {\n    customerCart {\n      id\n    }\n  }\n": types.CustomerCartIdDocument,
    "\n  mutation MergeCarts($source: String!, $destination: String!) {\n    mergeCarts(source_cart_id: $source, destination_cart_id: $destination) {\n      total_quantity\n    }\n  }\n": types.MergeCartsDocument,
    "\n  query PasswordRules {\n    storeConfig {\n      minimum_password_length\n      required_character_classes_number\n    }\n  }\n": types.PasswordRulesDocument,
    "\n  mutation RequestPasswordReset($email: String!) {\n    requestPasswordResetEmail(email: $email)\n  }\n": types.RequestPasswordResetDocument,
    "\n  mutation ResetPassword($email: String!, $token: String!, $password: String!) {\n    resetPassword(email: $email, resetPasswordToken: $token, newPassword: $password)\n  }\n": types.ResetPasswordDocument,
    "\n  mutation UpdateCustomerName($firstname: String!, $lastname: String!) {\n    updateCustomerV2(input: { firstname: $firstname, lastname: $lastname }) {\n      customer {\n        firstname\n        lastname\n      }\n    }\n  }\n": types.UpdateCustomerNameDocument,
    "\n  mutation ChangeCustomerPassword($currentPassword: String!, $newPassword: String!) {\n    changeCustomerPassword(currentPassword: $currentPassword, newPassword: $newPassword) {\n      email\n    }\n  }\n": types.ChangeCustomerPasswordDocument,
    "\n  query CustomerAddresses {\n    customer {\n      addresses {\n        ...CustomerAddressFields\n      }\n    }\n  }\n": types.CustomerAddressesDocument,
    "\n  query CustomerSummary {\n    customer {\n      firstname\n    }\n  }\n": types.CustomerSummaryDocument,
    "\n  query CustomerAccount {\n    customer {\n      firstname\n      lastname\n      email\n      orders(pageSize: 10, sort: { sort_field: CREATED_AT, sort_direction: DESC }) {\n        items {\n          id\n          number\n          order_date\n          status\n          total {\n            grand_total {\n              value\n              currency\n            }\n          }\n        }\n      }\n    }\n  }\n": types.CustomerAccountDocument,
    "\n  fragment OrderAddressFields on OrderAddress {\n    firstname\n    lastname\n    street\n    city\n    region\n    postcode\n    country_code\n    telephone\n  }\n": types.OrderAddressFieldsFragmentDoc,
    "\n  query CustomerOrder($number: String!) {\n    customer {\n      orders(filter: { number: { eq: $number } }) {\n        items {\n          id\n          number\n          order_date\n          status\n          shipping_method\n          payment_methods {\n            name\n          }\n          shipping_address {\n            ...OrderAddressFields\n          }\n          items {\n            id\n            product_name\n            product_sku\n            product_url_key\n            quantity_ordered\n            product_sale_price {\n              value\n              currency\n            }\n          }\n          total {\n            subtotal { value currency }\n            total_shipping { value currency }\n            grand_total { value currency }\n          }\n        }\n      }\n    }\n  }\n": types.CustomerOrderDocument,
    "\n  query SearchProducts($search: String!, $pageSize: Int!, $currentPage: Int!) {\n    products(search: $search, pageSize: $pageSize, currentPage: $currentPage) {\n      total_count\n      page_info {\n        current_page\n        total_pages\n      }\n      items {\n        ...ProductCard\n      }\n    }\n  }\n": types.SearchProductsDocument,
    "\n  mutation AddToWishlist($wishlistId: ID!, $sku: String!) {\n    addProductsToWishlist(wishlistId: $wishlistId, wishlistItems: [{ sku: $sku, quantity: 1 }]) {\n      wishlist {\n        ...WishlistFields\n      }\n      user_errors {\n        code\n        message\n      }\n    }\n  }\n": types.AddToWishlistDocument,
    "\n  mutation RemoveFromWishlist($wishlistId: ID!, $itemId: ID!) {\n    removeProductsFromWishlist(wishlistId: $wishlistId, wishlistItemsIds: [$itemId]) {\n      wishlist {\n        ...WishlistFields\n      }\n    }\n  }\n": types.RemoveFromWishlistDocument,
    "\n  fragment WishlistFields on Wishlist {\n    id\n    items_count\n    items_v2(pageSize: 100) {\n      items {\n        id\n        product {\n          uid\n          sku\n          name\n          url_key\n          stock_status\n          ...ProductPrice\n        }\n      }\n    }\n  }\n": types.WishlistFieldsFragmentDoc,
    "\n  query Wishlist {\n    customer {\n      wishlists {\n        ...WishlistFields\n      }\n    }\n  }\n": types.WishlistDocument,
    "\n  query WishlistConfig {\n    storeConfig {\n      magento_wishlist_general_is_enabled\n    }\n  }\n": types.WishlistConfigDocument,
    "\n  query AvailableStores {\n    availableStores(useCurrentGroup: true) {\n      store_code\n      store_name\n      store_group_name\n      locale\n      is_default_store\n      store_sort_order\n      timezone\n    }\n  }\n": types.AvailableStoresDocument,
    "\n  query StoreBranding {\n    storeConfig {\n      default_title\n      title_prefix\n      title_suffix\n      copyright\n    }\n  }\n": types.StoreBrandingDocument,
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
export function graphql(source: "\n  query AddressConfig {\n    countries {\n      id\n      full_name_locale\n      available_regions {\n        id\n        name\n      }\n    }\n    storeConfig {\n      default_country\n      countries_with_required_region\n      optional_zip_countries\n    }\n  }\n"): (typeof documents)["\n  query AddressConfig {\n    countries {\n      id\n      full_name_locale\n      available_regions {\n        id\n        name\n      }\n    }\n    storeConfig {\n      default_country\n      countries_with_required_region\n      optional_zip_countries\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment CustomerAddressFields on CustomerAddress {\n    id\n    firstname\n    lastname\n    telephone\n    street\n    building_number\n    floor_number\n    apartment_number\n    mark\n    city\n    region {\n      region_id\n      region\n    }\n    postcode\n    country_code\n    default_shipping\n    default_billing\n  }\n"): (typeof documents)["\n  fragment CustomerAddressFields on CustomerAddress {\n    id\n    firstname\n    lastname\n    telephone\n    street\n    building_number\n    floor_number\n    apartment_number\n    mark\n    city\n    region {\n      region_id\n      region\n    }\n    postcode\n    country_code\n    default_shipping\n    default_billing\n  }\n"];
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
export function graphql(source: "\n  fragment CartFields on Cart {\n    total_quantity\n    prices {\n      subtotal_excluding_tax { value currency }\n      grand_total { value currency }\n    }\n    items {\n      uid\n      quantity\n      product {\n        uid\n        sku\n        name\n        url_key\n        image { url label }\n      }\n      prices {\n        price { value currency }\n        row_total { value currency }\n      }\n    }\n  }\n"): (typeof documents)["\n  fragment CartFields on Cart {\n    total_quantity\n    prices {\n      subtotal_excluding_tax { value currency }\n      grand_total { value currency }\n    }\n    items {\n      uid\n      quantity\n      product {\n        uid\n        sku\n        name\n        url_key\n        image { url label }\n      }\n      prices {\n        price { value currency }\n        row_total { value currency }\n      }\n    }\n  }\n"];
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
export function graphql(source: "\n  query CategoryPage($urlPath: String!, $pageSize: Int!, $currentPage: Int!) {\n    categoryList(filters: { url_path: { eq: $urlPath } }) {\n      uid\n      name\n      url_path\n      meta_title\n      meta_description\n      description\n      breadcrumbs {\n        category_uid\n        category_name\n        category_url_path\n      }\n      children {\n        uid\n        name\n        url_path\n        include_in_menu\n        position\n      }\n    }\n    products(\n      filter: { category_url_path: { eq: $urlPath } }\n      pageSize: $pageSize\n      currentPage: $currentPage\n    ) {\n      total_count\n      page_info {\n        current_page\n        page_size\n        total_pages\n      }\n      items {\n        ...ProductCard\n      }\n    }\n  }\n"): (typeof documents)["\n  query CategoryPage($urlPath: String!, $pageSize: Int!, $currentPage: Int!) {\n    categoryList(filters: { url_path: { eq: $urlPath } }) {\n      uid\n      name\n      url_path\n      meta_title\n      meta_description\n      description\n      breadcrumbs {\n        category_uid\n        category_name\n        category_url_path\n      }\n      children {\n        uid\n        name\n        url_path\n        include_in_menu\n        position\n      }\n    }\n    products(\n      filter: { category_url_path: { eq: $urlPath } }\n      pageSize: $pageSize\n      currentPage: $currentPage\n    ) {\n      total_count\n      page_info {\n        current_page\n        page_size\n        total_pages\n      }\n      items {\n        ...ProductCard\n      }\n    }\n  }\n"];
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
export function graphql(source: "\n  fragment ProductCard on ProductInterface {\n    __typename\n    uid\n    sku\n    name\n    url_key\n    stock_status\n    # small_image returns a broken relative path on this instance; image is\n    # absolute and already resized by Magento.\n    image { url label }\n    ...ProductPrice\n  }\n"): (typeof documents)["\n  fragment ProductCard on ProductInterface {\n    __typename\n    uid\n    sku\n    name\n    url_key\n    stock_status\n    # small_image returns a broken relative path on this instance; image is\n    # absolute and already resized by Magento.\n    image { url label }\n    ...ProductPrice\n  }\n"];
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
export function graphql(source: "\n  mutation PlaceOrder($cartId: String!) {\n    placeOrder(input: { cart_id: $cartId }) {\n      orderV2 {\n        number\n      }\n      errors {\n        code\n        message\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation PlaceOrder($cartId: String!) {\n    placeOrder(input: { cart_id: $cartId }) {\n      orderV2 {\n        number\n      }\n      errors {\n        code\n        message\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation SetPaymentMethod($cartId: String!, $code: String!) {\n    setBillingAddressOnCart(\n      input: { cart_id: $cartId, billing_address: { same_as_shipping: true } }\n    ) {\n      cart {\n        email\n      }\n    }\n    setPaymentMethodOnCart(\n      input: { cart_id: $cartId, payment_method: { code: $code } }\n    ) {\n      cart {\n        ...CheckoutCartFields\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation SetPaymentMethod($cartId: String!, $code: String!) {\n    setBillingAddressOnCart(\n      input: { cart_id: $cartId, billing_address: { same_as_shipping: true } }\n    ) {\n      cart {\n        email\n      }\n    }\n    setPaymentMethodOnCart(\n      input: { cart_id: $cartId, payment_method: { code: $code } }\n    ) {\n      cart {\n        ...CheckoutCartFields\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation SetShippingAddress($cartId: String!, $shippingAddress: ShippingAddressInput!) {\n    setShippingAddressesOnCart(\n      input: { cart_id: $cartId, shipping_addresses: [$shippingAddress] }\n    ) {\n      cart {\n        ...CheckoutCartFields\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation SetShippingAddress($cartId: String!, $shippingAddress: ShippingAddressInput!) {\n    setShippingAddressesOnCart(\n      input: { cart_id: $cartId, shipping_addresses: [$shippingAddress] }\n    ) {\n      cart {\n        ...CheckoutCartFields\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation SetShippingDetails(\n    $cartId: String!\n    $email: String!\n    $address: CartAddressInput!\n  ) {\n    setGuestEmailOnCart(input: { cart_id: $cartId, email: $email }) {\n      cart {\n        email\n      }\n    }\n    setShippingAddressesOnCart(\n      input: { cart_id: $cartId, shipping_addresses: [{ address: $address }] }\n    ) {\n      cart {\n        ...CheckoutCartFields\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation SetShippingDetails(\n    $cartId: String!\n    $email: String!\n    $address: CartAddressInput!\n  ) {\n    setGuestEmailOnCart(input: { cart_id: $cartId, email: $email }) {\n      cart {\n        email\n      }\n    }\n    setShippingAddressesOnCart(\n      input: { cart_id: $cartId, shipping_addresses: [{ address: $address }] }\n    ) {\n      cart {\n        ...CheckoutCartFields\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation SetShippingMethod(\n    $cartId: String!\n    $carrierCode: String!\n    $methodCode: String!\n  ) {\n    setShippingMethodsOnCart(\n      input: {\n        cart_id: $cartId\n        shipping_methods: [{ carrier_code: $carrierCode, method_code: $methodCode }]\n      }\n    ) {\n      cart {\n        ...CheckoutCartFields\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation SetShippingMethod(\n    $cartId: String!\n    $carrierCode: String!\n    $methodCode: String!\n  ) {\n    setShippingMethodsOnCart(\n      input: {\n        cart_id: $cartId\n        shipping_methods: [{ carrier_code: $carrierCode, method_code: $methodCode }]\n      }\n    ) {\n      cart {\n        ...CheckoutCartFields\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment CheckoutCartFields on Cart {\n    email\n    total_quantity\n    items {\n      uid\n      quantity\n      product {\n        uid\n        name\n        image { url label }\n      }\n      prices {\n        row_total { value currency }\n      }\n    }\n    shipping_addresses {\n      firstname\n      lastname\n      street\n      city\n      postcode\n      telephone\n      country { code }\n      region { region_id }\n      available_shipping_methods {\n        carrier_code\n        method_code\n        carrier_title\n        method_title\n        amount { value currency }\n        available\n      }\n      selected_shipping_method {\n        carrier_code\n        method_code\n      }\n    }\n    available_payment_methods {\n      code\n      title\n    }\n    selected_payment_method {\n      code\n    }\n    prices {\n      subtotal_excluding_tax { value currency }\n      grand_total { value currency }\n    }\n  }\n"): (typeof documents)["\n  fragment CheckoutCartFields on Cart {\n    email\n    total_quantity\n    items {\n      uid\n      quantity\n      product {\n        uid\n        name\n        image { url label }\n      }\n      prices {\n        row_total { value currency }\n      }\n    }\n    shipping_addresses {\n      firstname\n      lastname\n      street\n      city\n      postcode\n      telephone\n      country { code }\n      region { region_id }\n      available_shipping_methods {\n        carrier_code\n        method_code\n        carrier_title\n        method_title\n        amount { value currency }\n        available\n      }\n      selected_shipping_method {\n        carrier_code\n        method_code\n      }\n    }\n    available_payment_methods {\n      code\n      title\n    }\n    selected_payment_method {\n      code\n    }\n    prices {\n      subtotal_excluding_tax { value currency }\n      grand_total { value currency }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CheckoutCart($cartId: String!) {\n    cart(cart_id: $cartId) {\n      ...CheckoutCartFields\n    }\n  }\n"): (typeof documents)["\n  query CheckoutCart($cartId: String!) {\n    cart(cart_id: $cartId) {\n      ...CheckoutCartFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CmsPage($identifier: String!) {\n    cmsPage(identifier: $identifier) {\n      identifier\n      title\n      content_heading\n      content\n      meta_title\n      meta_description\n    }\n  }\n"): (typeof documents)["\n  query CmsPage($identifier: String!) {\n    cmsPage(identifier: $identifier) {\n      identifier\n      title\n      content_heading\n      content\n      meta_title\n      meta_description\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CmsHomeIdentifier {\n    storeConfig {\n      cms_home_page\n    }\n  }\n"): (typeof documents)["\n  query CmsHomeIdentifier {\n    storeConfig {\n      cms_home_page\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateCustomerAddress($input: CustomerAddressInput!) {\n    createCustomerAddress(input: $input) {\n      ...CustomerAddressFields\n    }\n  }\n"): (typeof documents)["\n  mutation CreateCustomerAddress($input: CustomerAddressInput!) {\n    createCustomerAddress(input: $input) {\n      ...CustomerAddressFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateCustomerAddress($id: Int!, $input: CustomerAddressInput!) {\n    updateCustomerAddress(id: $id, input: $input) {\n      ...CustomerAddressFields\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateCustomerAddress($id: Int!, $input: CustomerAddressInput!) {\n    updateCustomerAddress(id: $id, input: $input) {\n      ...CustomerAddressFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DeleteCustomerAddress($id: Int!) {\n    deleteCustomerAddress(id: $id)\n  }\n"): (typeof documents)["\n  mutation DeleteCustomerAddress($id: Int!) {\n    deleteCustomerAddress(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation GenerateCustomerToken($email: String!, $password: String!) {\n    generateCustomerToken(email: $email, password: $password) {\n      token\n    }\n  }\n"): (typeof documents)["\n  mutation GenerateCustomerToken($email: String!, $password: String!) {\n    generateCustomerToken(email: $email, password: $password) {\n      token\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation RevokeCustomerToken {\n    revokeCustomerToken {\n      result\n    }\n  }\n"): (typeof documents)["\n  mutation RevokeCustomerToken {\n    revokeCustomerToken {\n      result\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateCustomer($input: CustomerCreateInput!) {\n    createCustomerV2(input: $input) {\n      customer {\n        email\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation CreateCustomer($input: CustomerCreateInput!) {\n    createCustomerV2(input: $input) {\n      customer {\n        email\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query IsEmailAvailable($email: String!) {\n    isEmailAvailable(email: $email) {\n      is_email_available\n    }\n  }\n"): (typeof documents)["\n  query IsEmailAvailable($email: String!) {\n    isEmailAvailable(email: $email) {\n      is_email_available\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CustomerCartId {\n    customerCart {\n      id\n    }\n  }\n"): (typeof documents)["\n  query CustomerCartId {\n    customerCart {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation MergeCarts($source: String!, $destination: String!) {\n    mergeCarts(source_cart_id: $source, destination_cart_id: $destination) {\n      total_quantity\n    }\n  }\n"): (typeof documents)["\n  mutation MergeCarts($source: String!, $destination: String!) {\n    mergeCarts(source_cart_id: $source, destination_cart_id: $destination) {\n      total_quantity\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query PasswordRules {\n    storeConfig {\n      minimum_password_length\n      required_character_classes_number\n    }\n  }\n"): (typeof documents)["\n  query PasswordRules {\n    storeConfig {\n      minimum_password_length\n      required_character_classes_number\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation RequestPasswordReset($email: String!) {\n    requestPasswordResetEmail(email: $email)\n  }\n"): (typeof documents)["\n  mutation RequestPasswordReset($email: String!) {\n    requestPasswordResetEmail(email: $email)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation ResetPassword($email: String!, $token: String!, $password: String!) {\n    resetPassword(email: $email, resetPasswordToken: $token, newPassword: $password)\n  }\n"): (typeof documents)["\n  mutation ResetPassword($email: String!, $token: String!, $password: String!) {\n    resetPassword(email: $email, resetPasswordToken: $token, newPassword: $password)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateCustomerName($firstname: String!, $lastname: String!) {\n    updateCustomerV2(input: { firstname: $firstname, lastname: $lastname }) {\n      customer {\n        firstname\n        lastname\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateCustomerName($firstname: String!, $lastname: String!) {\n    updateCustomerV2(input: { firstname: $firstname, lastname: $lastname }) {\n      customer {\n        firstname\n        lastname\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation ChangeCustomerPassword($currentPassword: String!, $newPassword: String!) {\n    changeCustomerPassword(currentPassword: $currentPassword, newPassword: $newPassword) {\n      email\n    }\n  }\n"): (typeof documents)["\n  mutation ChangeCustomerPassword($currentPassword: String!, $newPassword: String!) {\n    changeCustomerPassword(currentPassword: $currentPassword, newPassword: $newPassword) {\n      email\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CustomerAddresses {\n    customer {\n      addresses {\n        ...CustomerAddressFields\n      }\n    }\n  }\n"): (typeof documents)["\n  query CustomerAddresses {\n    customer {\n      addresses {\n        ...CustomerAddressFields\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CustomerSummary {\n    customer {\n      firstname\n    }\n  }\n"): (typeof documents)["\n  query CustomerSummary {\n    customer {\n      firstname\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CustomerAccount {\n    customer {\n      firstname\n      lastname\n      email\n      orders(pageSize: 10, sort: { sort_field: CREATED_AT, sort_direction: DESC }) {\n        items {\n          id\n          number\n          order_date\n          status\n          total {\n            grand_total {\n              value\n              currency\n            }\n          }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query CustomerAccount {\n    customer {\n      firstname\n      lastname\n      email\n      orders(pageSize: 10, sort: { sort_field: CREATED_AT, sort_direction: DESC }) {\n        items {\n          id\n          number\n          order_date\n          status\n          total {\n            grand_total {\n              value\n              currency\n            }\n          }\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment OrderAddressFields on OrderAddress {\n    firstname\n    lastname\n    street\n    city\n    region\n    postcode\n    country_code\n    telephone\n  }\n"): (typeof documents)["\n  fragment OrderAddressFields on OrderAddress {\n    firstname\n    lastname\n    street\n    city\n    region\n    postcode\n    country_code\n    telephone\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CustomerOrder($number: String!) {\n    customer {\n      orders(filter: { number: { eq: $number } }) {\n        items {\n          id\n          number\n          order_date\n          status\n          shipping_method\n          payment_methods {\n            name\n          }\n          shipping_address {\n            ...OrderAddressFields\n          }\n          items {\n            id\n            product_name\n            product_sku\n            product_url_key\n            quantity_ordered\n            product_sale_price {\n              value\n              currency\n            }\n          }\n          total {\n            subtotal { value currency }\n            total_shipping { value currency }\n            grand_total { value currency }\n          }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query CustomerOrder($number: String!) {\n    customer {\n      orders(filter: { number: { eq: $number } }) {\n        items {\n          id\n          number\n          order_date\n          status\n          shipping_method\n          payment_methods {\n            name\n          }\n          shipping_address {\n            ...OrderAddressFields\n          }\n          items {\n            id\n            product_name\n            product_sku\n            product_url_key\n            quantity_ordered\n            product_sale_price {\n              value\n              currency\n            }\n          }\n          total {\n            subtotal { value currency }\n            total_shipping { value currency }\n            grand_total { value currency }\n          }\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query SearchProducts($search: String!, $pageSize: Int!, $currentPage: Int!) {\n    products(search: $search, pageSize: $pageSize, currentPage: $currentPage) {\n      total_count\n      page_info {\n        current_page\n        total_pages\n      }\n      items {\n        ...ProductCard\n      }\n    }\n  }\n"): (typeof documents)["\n  query SearchProducts($search: String!, $pageSize: Int!, $currentPage: Int!) {\n    products(search: $search, pageSize: $pageSize, currentPage: $currentPage) {\n      total_count\n      page_info {\n        current_page\n        total_pages\n      }\n      items {\n        ...ProductCard\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation AddToWishlist($wishlistId: ID!, $sku: String!) {\n    addProductsToWishlist(wishlistId: $wishlistId, wishlistItems: [{ sku: $sku, quantity: 1 }]) {\n      wishlist {\n        ...WishlistFields\n      }\n      user_errors {\n        code\n        message\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation AddToWishlist($wishlistId: ID!, $sku: String!) {\n    addProductsToWishlist(wishlistId: $wishlistId, wishlistItems: [{ sku: $sku, quantity: 1 }]) {\n      wishlist {\n        ...WishlistFields\n      }\n      user_errors {\n        code\n        message\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation RemoveFromWishlist($wishlistId: ID!, $itemId: ID!) {\n    removeProductsFromWishlist(wishlistId: $wishlistId, wishlistItemsIds: [$itemId]) {\n      wishlist {\n        ...WishlistFields\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation RemoveFromWishlist($wishlistId: ID!, $itemId: ID!) {\n    removeProductsFromWishlist(wishlistId: $wishlistId, wishlistItemsIds: [$itemId]) {\n      wishlist {\n        ...WishlistFields\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment WishlistFields on Wishlist {\n    id\n    items_count\n    items_v2(pageSize: 100) {\n      items {\n        id\n        product {\n          uid\n          sku\n          name\n          url_key\n          stock_status\n          ...ProductPrice\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  fragment WishlistFields on Wishlist {\n    id\n    items_count\n    items_v2(pageSize: 100) {\n      items {\n        id\n        product {\n          uid\n          sku\n          name\n          url_key\n          stock_status\n          ...ProductPrice\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Wishlist {\n    customer {\n      wishlists {\n        ...WishlistFields\n      }\n    }\n  }\n"): (typeof documents)["\n  query Wishlist {\n    customer {\n      wishlists {\n        ...WishlistFields\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query WishlistConfig {\n    storeConfig {\n      magento_wishlist_general_is_enabled\n    }\n  }\n"): (typeof documents)["\n  query WishlistConfig {\n    storeConfig {\n      magento_wishlist_general_is_enabled\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query AvailableStores {\n    availableStores(useCurrentGroup: true) {\n      store_code\n      store_name\n      store_group_name\n      locale\n      is_default_store\n      store_sort_order\n      timezone\n    }\n  }\n"): (typeof documents)["\n  query AvailableStores {\n    availableStores(useCurrentGroup: true) {\n      store_code\n      store_name\n      store_group_name\n      locale\n      is_default_store\n      store_sort_order\n      timezone\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query StoreBranding {\n    storeConfig {\n      default_title\n      title_prefix\n      title_suffix\n      copyright\n    }\n  }\n"): (typeof documents)["\n  query StoreBranding {\n    storeConfig {\n      default_title\n      title_prefix\n      title_suffix\n      copyright\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;