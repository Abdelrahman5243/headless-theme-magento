import "server-only";
import { cookies } from "next/headers";
import { CustomerCartIdQuery } from "@/features/customer/mutations/auth";
import { magentoFetch } from "@/lib/graphql/server/magento-fetch";
import type { Locale } from "@/lib/store";
import { CreateGuestCartMutation } from "../mutations/create-guest-cart";

const COOKIE_NAME = "cart_id";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

/**
 * The session cart ID lives only in an httpOnly cookie. One cart serves all
 * locales. For signed-in customers it is their Magento customer cart.
 */
export async function getCartId(): Promise<string | null> {
  return (await cookies()).get(COOKIE_NAME)?.value ?? null;
}

export async function setCartId(id: string): Promise<void> {
  (await cookies()).set(COOKIE_NAME, id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });
}

export async function clearCartId(): Promise<void> {
  (await cookies()).delete(COOKIE_NAME);
}

/** Guest: a new guest cart. Customer: their (auto-created) customer cart. */
export async function createCartId(locale: Locale, token?: string | null): Promise<string> {
  const id = token
    ? (await magentoFetch({ query: CustomerCartIdQuery, locale, token })).customerCart.id
    : (await magentoFetch({ query: CreateGuestCartMutation, locale })).createGuestCart?.cart?.id;
  if (!id) throw new Error("Magento did not return a cart ID");
  await setCartId(id);
  return id;
}
