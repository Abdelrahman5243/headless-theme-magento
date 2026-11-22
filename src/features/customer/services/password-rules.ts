import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { magentoFetch } from "@/lib/graphql/server/magento-fetch";
import type { Locale } from "@/lib/store";
import { PasswordRulesQuery } from "../mutations/auth";
import type { PasswordRules } from "../types";

export async function getPasswordRules(locale: Locale): Promise<PasswordRules> {
  "use cache";
  cacheLife("hours");
  cacheTag("password-rules");

  const data = await magentoFetch({ query: PasswordRulesQuery, locale });
  return {
    minLength: Number(data.storeConfig?.minimum_password_length) || 8,
    requiredClasses: Number(data.storeConfig?.required_character_classes_number) || 3,
  };
}
