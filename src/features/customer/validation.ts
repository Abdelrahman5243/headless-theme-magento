import { z } from "zod";
import type { MessageKey } from "@/i18n/types";
import type { PasswordRules } from "./types";

export type FieldErrors<T extends string> = Partial<Record<T, MessageKey>>;

const required = z.string().trim().min(1, "customer.validation.required");
const email = required.pipe(z.email("customer.validation.email"));

/** Magento counts lowercase, uppercase, digits and special characters. */
function characterClasses(password: string): number {
  return [/[a-z]/, /[A-Z]/, /[0-9]/, /[^a-zA-Z0-9]/].filter((re) => re.test(password)).length;
}

function collect<T extends string>(result: z.ZodSafeParseResult<unknown>): FieldErrors<T> {
  if (result.success) return {};
  const errors: FieldErrors<T> = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as T;
    errors[field] ??= issue.message as MessageKey;
  }
  return errors;
}

export type SignInValues = { email: string; password: string };

export function validateSignIn(values: SignInValues) {
  return collect<keyof SignInValues>(
    z.object({ email, password: z.string().min(1, "customer.validation.required") }).safeParse(values),
  );
}

export type RegisterValues = SignInValues & {
  firstname: string;
  lastname: string;
  /** Only for stores with `MAGENTO_CUSTOMER_MOBILE`; not a standard Magento field. */
  mobile: string;
};

/** Shared by the form (instant feedback) and the Server Action (authoritative). */
export function validateRegister(values: RegisterValues, rules: PasswordRules, withMobile: boolean) {
  return collect<keyof RegisterValues>(
    z
      .object({
        firstname: required,
        lastname: required,
        mobile: withMobile ? required : z.string(),
        email,
        password: passwordSchema(rules),
      })
      .safeParse(values),
  );
}

export type ForgotValues = { email: string };

export function validateForgot(values: ForgotValues) {
  return collect<keyof ForgotValues>(z.object({ email }).safeParse(values));
}

/** Password policy check shared by register, reset and change-password. */
export function passwordSchema(rules: PasswordRules) {
  return z
    .string()
    .min(rules.minLength, "customer.validation.passwordLength")
    .refine(
      (value) => characterClasses(value) >= rules.requiredClasses,
      "customer.validation.passwordClasses",
    );
}

export type ResetValues = { email: string; password: string; token: string };

export function validateReset(values: ResetValues, rules: PasswordRules) {
  return collect<keyof ResetValues>(
    z.object({ email, password: passwordSchema(rules), token: required }).safeParse(values),
  );
}

export type ChangePasswordValues = { currentPassword: string; newPassword: string };

export function validateChangePassword(values: ChangePasswordValues, rules: PasswordRules) {
  return collect<keyof ChangePasswordValues>(
    z
      .object({
        currentPassword: z.string().min(1, "customer.validation.required"),
        newPassword: passwordSchema(rules),
      })
      .safeParse(values),
  );
}

export type NameValues = { firstname: string; lastname: string };

export function validateName(values: NameValues) {
  return collect<keyof NameValues>(
    z.object({ firstname: required, lastname: required }).safeParse(values),
  );
}
