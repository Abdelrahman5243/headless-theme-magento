"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { routes } from "@/lib/routes";
import { useCustomerSummary } from "../hooks/use-customer";

/** Header entry: "Sign in" or "Hi, <name>" (no Magento call when signed out). */
export function AccountLink() {
  const t = useTranslations("nav");
  const { customer } = useCustomerSummary();
  return customer ? (
    <Link href={routes.account()}>{t("account", { name: customer.firstname ?? "" })}</Link>
  ) : (
    <Link href={routes.signIn()}>{t("signIn")}</Link>
  );
}
