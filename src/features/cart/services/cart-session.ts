import "server-only";
import { cookies } from "next/headers";
import type { Locale } from "@/lib/config/store";
import { magentoFetch } from "@/lib/graphql/server/magento-fetch";
import { CreateGuestCartMutation } from "../mutations/create-guest-cart";

const COOKIE_NAME = "cart_id";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

/** Guest cart ID lives only in an httpOnly cookie. One cart serves all locales. */
export async function getCartId(): Promise<string | null> {
  return (await cookies()).get(COOKIE_NAME)?.value ?? null;
}

export async function clearCartId(): Promise<void> {
  (await cookies()).delete(COOKIE_NAME);
}

export async function createCartId(locale: Locale): Promise<string> {
  const data = await magentoFetch({ query: CreateGuestCartMutation, locale });
  const id = data.createGuestCart?.cart?.id;
  if (!id) throw new Error("Magento did not return a cart ID");

  (await cookies()).set(COOKIE_NAME, id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });
  return id;
}
