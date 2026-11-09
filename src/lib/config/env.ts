import { z } from "zod";

/** Server-only environment. Never import this module from Client Components. */
const serverEnvSchema = z.object({
  MAGENTO_GRAPHQL_URL: z.url(),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

let cached: ServerEnv | undefined;

export function getServerEnv(): ServerEnv {
  cached ??= serverEnvSchema.parse({
    MAGENTO_GRAPHQL_URL: process.env.MAGENTO_GRAPHQL_URL,
  });
  return cached;
}
