import "server-only";
import { cookies } from "next/headers";

const COOKIE_NAME = "customer_token";
/** Magento's default customer token lifetime is 1 hour. */
const MAX_AGE_SECONDS = 60 * 60;

/** Customer token lives only in an httpOnly cookie; never sent to JavaScript. */
export async function getCustomerToken(): Promise<string | null> {
  return (await cookies()).get(COOKIE_NAME)?.value ?? null;
}

export async function setCustomerToken(token: string): Promise<void> {
  (await cookies()).set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });
}

export async function clearCustomerToken(): Promise<void> {
  (await cookies()).delete(COOKIE_NAME);
}
