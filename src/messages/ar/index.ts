import type { Messages } from "../en";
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

/** `satisfies` fails the build if a key is missing compared to English. */
const messages = { address, cart, catalog, checkout, common, customer, errors, nav, search, wishlist } satisfies Messages;

export default messages;
