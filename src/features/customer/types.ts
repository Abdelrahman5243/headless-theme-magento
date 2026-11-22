import type { MessageKey } from "@/i18n/types";

/** Password policy from Magento's customer configuration. */
export type PasswordRules = { minLength: number; requiredClasses: number };

export type AuthResult =
  | { ok: true }
  | { ok: false; error: MessageKey; field?: string };
