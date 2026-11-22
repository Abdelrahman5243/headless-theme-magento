import type { MessageKey } from "@/i18n/types";

/**
 * Feature-level business errors: Magento `user_errors[].code` -> translation.
 * `has` is the translator's `t.has`. Raw backend messages are never shown.
 */
export function cartErrorKey(
  code: string | null | undefined,
  has: (key: MessageKey) => boolean,
): MessageKey {
  const key = `cart.errors.${code ?? "UNDEFINED"}` as MessageKey;
  return has(key) ? key : "cart.errors.UNDEFINED";
}
