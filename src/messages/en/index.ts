import address from "./address.json";
import cart from "./cart.json";
import catalog from "./catalog.json";
import checkout from "./checkout.json";
import common from "./common.json";
import customer from "./customer.json";
import errors from "./errors.json";
import nav from "./nav.json";
import search from "./search.json";
import wishlist from "./wishlist.json";

/**
 * Source messages, one file per domain (= next-intl namespace).
 * Adding a domain: create `<domain>.json` in every locale and register it here
 * and in each locale's index.ts.
 */
const messages = { address, cart, catalog, checkout, common, customer, errors, nav, search, wishlist };

export type Messages = typeof messages;
export default messages;
