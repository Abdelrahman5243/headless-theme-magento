import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";

/**
 * Locale routing: redirects "/" and unprefixed paths to the visitor's
 * language (cookie, then Accept-Language) and remembers it in NEXT_LOCALE.
 */
export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next internals and files with an extension.
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
