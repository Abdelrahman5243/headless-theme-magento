import { z } from "zod";
import type { MessageKey } from "@/i18n/types";

/** Guest checkout email (addresses are validated by features/address). */
export function validateEmail(email: string): MessageKey | null {
  const result = z
    .string()
    .trim()
    .min(1, "checkout.validation.required")
    .pipe(z.email("checkout.validation.email"))
    .safeParse(email);
  return result.success ? null : (result.error.issues[0].message as MessageKey);
}
