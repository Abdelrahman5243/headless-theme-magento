import { z } from "zod";

/** Server-only environment. Never import this module from Client Components. */
const serverEnvSchema = z.object({
  MAGENTO_GRAPHQL_URL: z.url(),
  /** Public storefront origin, used for canonical and hreflang URLs. */
  SITE_URL: z.url().default("http://localhost:3000"),
  /** "true" when a store extension adds a required `mobile` field to registration. */
  MAGENTO_CUSTOMER_MOBILE: z.stringbool().default(false),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

let cached: ServerEnv | undefined;

export function getServerEnv(): ServerEnv {
  cached ??= serverEnvSchema.parse({
    MAGENTO_GRAPHQL_URL: process.env.MAGENTO_GRAPHQL_URL,
    SITE_URL: process.env.SITE_URL,
    MAGENTO_CUSTOMER_MOBILE: process.env.MAGENTO_CUSTOMER_MOBILE || undefined,
  });
  return cached;
}
