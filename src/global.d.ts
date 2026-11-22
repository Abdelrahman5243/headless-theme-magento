import type { Messages } from "@/messages/en";

/**
 * Typed translation keys for next-intl. `Locale` is intentionally not narrowed:
 * locales are validated at runtime against Magento's Store Views.
 */
declare module "next-intl" {
  interface AppConfig {
    Messages: Messages;
  }
}
