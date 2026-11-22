import type { MessageKey } from "@/i18n/types";

/** Magento `placeOrder.errors[].code` -> translation. Raw messages never shown. */
export function placeOrderErrorKey(
  code: string,
  has: (key: MessageKey) => boolean,
): MessageKey {
  const key = `checkout.errors.${code}` as MessageKey;
  return has(key) ? key : "checkout.errors.UNDEFINED";
}
