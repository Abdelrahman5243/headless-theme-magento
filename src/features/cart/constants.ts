/**
 * Client operations send this value as `cartId`. The /api/graphql proxy
 * replaces it with the real cart ID from an httpOnly cookie, so the ID never
 * reaches browser JavaScript. Never select `Cart.id` in client documents.
 */
export const CART_SESSION_ID = "__session__";
