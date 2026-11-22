"use client";

import { UserIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { routes } from "@/lib/routes";
import { useCustomerSummary } from "../hooks/use-customer";

/** Header entry: account icon; shows the first name when signed in (no Magento call signed out). */
export function AccountLink() {
  const t = useTranslations("nav");
  const { customer } = useCustomerSummary();
  const label = customer ? t("account", { name: customer.firstname ?? "" }) : t("signIn");

  return (
    <Link
      href={customer ? routes.account() : routes.signIn()}
      aria-label={label}
      className="flex h-10 items-center gap-2 rounded-md px-2.5 text-sm hover:bg-muted"
    >
      <UserIcon aria-hidden className="size-5" />
      <span className="hidden max-w-32 truncate lg:inline">{label}</span>
    </Link>
  );
}
