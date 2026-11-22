import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import type { Messages } from "@/messages/en";
import { routing } from "./routing";

/**
 * Server code always passes the locale explicitly (from the [locale] param),
 * so next-intl never needs request headers and pages stay prerenderable.
 */
export default getRequestConfig(async ({ locale, requestLocale }) => {
  const requested = locale ?? (await requestLocale);
  const resolved = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  const messages: Messages = (await import(`../messages/${resolved}/index.ts`)).default;
  return { locale: resolved, messages };
});
