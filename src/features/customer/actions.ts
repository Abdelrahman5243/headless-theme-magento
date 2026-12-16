"use server";

import { getCartId, setCartId, clearCartId } from "@/features/cart/services/cart-session";
import { getServerEnv } from "@/lib/config/env";
import { errorMessageKey } from "@/lib/errors/messages";
import { isMagentoError, MAGENTO_ERROR_CATEGORY } from "@/lib/errors";
import { magentoFetch } from "@/lib/graphql/server/magento-fetch";
import { getStore } from "@/lib/store/server";
import {
  CreateCustomerMutation,
  CustomerCartIdQuery,
  GenerateCustomerTokenMutation,
  IsEmailAvailableQuery,
  MergeCartsMutation,
  RequestPasswordResetMutation,
  ResetPasswordMutation,
  RevokeCustomerTokenMutation,
} from "./mutations/auth";
import { getPasswordRules } from "./services/password-rules";
import {
  clearCustomerToken,
  getCustomerToken,
  setCustomerToken,
} from "./services/customer-session";
import type { AuthResult } from "./types";
import {
  validateForgot,
  validateRegister,
  validateReset,
  validateSignIn,
  type ForgotValues,
  type RegisterValues,
  type ResetValues,
  type SignInValues,
} from "./validation";

/**
 * Authentication runs server-side: the Magento token goes straight into an
 * httpOnly cookie and never reaches the browser. Next.js protects Server
 * Actions against CSRF (same-origin check).
 */

async function assertLocale(locale: string) {
  if (!(await getStore(locale))) throw new Error(`Unknown locale: ${locale}`);
}

/** Moves the guest cart's items into the customer's cart, then adopts it. */
async function adoptCustomerCart(locale: string, token: string) {
  const guestCartId = await getCartId();
  const { customerCart } = await magentoFetch({ query: CustomerCartIdQuery, locale, token });
  if (guestCartId && guestCartId !== customerCart.id) {
    try {
      await magentoFetch({
        query: MergeCartsMutation,
        variables: { source: guestCartId, destination: customerCart.id },
        locale,
        token,
      });
    } catch {
      // The guest cart may have expired; the customer cart is still valid.
    }
  }
  await setCartId(customerCart.id);
}

export async function signIn(locale: string, values: SignInValues): Promise<AuthResult> {
  await assertLocale(locale);
  const errors = validateSignIn(values);
  const [field] = Object.keys(errors) as (keyof SignInValues)[];
  if (field) return { ok: false, error: errors[field]!, field };

  try {
    const data = await magentoFetch({
      query: GenerateCustomerTokenMutation,
      variables: { email: values.email.trim(), password: values.password },
      locale,
    });
    const token = data.generateCustomerToken?.token;
    if (!token) return { ok: false, error: "errors.generic" };

    await setCustomerToken(token);
    await adoptCustomerCart(locale, token);
    return { ok: true };
  } catch (error) {
    if (isMagentoError(error) && error.hasCategory(MAGENTO_ERROR_CATEGORY.authentication)) {
      return { ok: false, error: "customer.errors.invalidCredentials" };
    }
    return { ok: false, error: errorMessageKey(error) };
  }
}

export async function register(locale: string, values: RegisterValues): Promise<AuthResult> {
  await assertLocale(locale);
  const withMobile = getServerEnv().MAGENTO_CUSTOMER_MOBILE;
  const errors = validateRegister(values, await getPasswordRules(locale), withMobile);
  const [field] = Object.keys(errors) as (keyof RegisterValues)[];
  if (field) return { ok: false, error: errors[field]!, field };

  try {
    const email = values.email.trim();
    const { isEmailAvailable } = await magentoFetch({
      query: IsEmailAvailableQuery,
      variables: { email },
      locale,
    });
    if (isEmailAvailable?.is_email_available === false) {
      return { ok: false, error: "customer.errors.emailExists", field: "email" };
    }

    await magentoFetch({
      query: CreateCustomerMutation,
      variables: {
        input: {
          firstname: values.firstname.trim(),
          lastname: values.lastname.trim(),
          ...(withMobile ? { mobile: values.mobile.trim() } : {}),
          email,
          password: values.password,
        },
      },
      locale,
    });
  } catch (error) {
    if (isMagentoError(error) && error.hasCategory(MAGENTO_ERROR_CATEGORY.input)) {
      return { ok: false, error: "customer.errors.registerFailed" };
    }
    return { ok: false, error: errorMessageKey(error) };
  }

  return signIn(locale, { email: values.email, password: values.password });
}

/** Revokes the token in Magento and forgets the session (and its cart). */
export async function signOut(locale: string): Promise<void> {
  await assertLocale(locale);
  const token = await getCustomerToken();
  if (token) {
    try {
      await magentoFetch({ query: RevokeCustomerTokenMutation, locale, token });
    } catch {
      // Already expired: nothing to revoke.
    }
  }
  await clearCustomerToken();
  await clearCartId();
}

/**
 * Always reports success for a valid email, whether or not an account exists:
 * Magento errors on unknown emails, and echoing that would reveal which
 * addresses have accounts (user enumeration).
 */
export async function requestPasswordReset(
  locale: string,
  values: ForgotValues,
): Promise<AuthResult> {
  await assertLocale(locale);
  const errors = validateForgot(values);
  if (errors.email) return { ok: false, error: errors.email, field: "email" };

  try {
    await magentoFetch({
      query: RequestPasswordResetMutation,
      variables: { email: values.email.trim() },
      locale,
    });
  } catch (error) {
    // Only infrastructure failures are surfaced; "unknown email" is not.
    if (isMagentoError(error) && (error.kind === "network" || error.kind === "http")) {
      return { ok: false, error: errorMessageKey(error) };
    }
  }
  return { ok: true };
}

/** Sets the new password, then signs the customer in. */
export async function resetPassword(locale: string, values: ResetValues): Promise<AuthResult> {
  await assertLocale(locale);
  const errors = validateReset(values, await getPasswordRules(locale));
  const [field] = Object.keys(errors) as (keyof ResetValues)[];
  if (field) return { ok: false, error: errors[field]!, field };

  try {
    await magentoFetch({
      query: ResetPasswordMutation,
      variables: { email: values.email.trim(), token: values.token, password: values.password },
      locale,
    });
  } catch (error) {
    if (isMagentoError(error) && error.kind === "graphql") {
      return { ok: false, error: "customer.errors.resetFailed" };
    }
    return { ok: false, error: errorMessageKey(error) };
  }

  return signIn(locale, { email: values.email, password: values.password });
}
