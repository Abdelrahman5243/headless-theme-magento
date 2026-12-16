import type { MessageKey } from "@/i18n/types";

/** Magento puts the reason an order was refused in the error's `extensions.error_code`. */
export function placeOrderErrorCode(error: unknown): string | null {
  const errors = (error as { errors?: { extensions?: { error_code?: unknown } }[] } | null)?.errors;
  const code = Array.isArray(errors) ? errors[0]?.extensions?.error_code : null;
  return typeof code === "string" ? code : null;
}

/** `placeOrder` error code -> translation. Raw messages never shown. */
export function placeOrderErrorKey(
  code: string,
  has: (key: MessageKey) => boolean,
): MessageKey {
  const key = `checkout.errors.${code}` as MessageKey;
  return has(key) ? key : "checkout.errors.UNDEFINED";
}
