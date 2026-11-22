"use client";

import { HeartIcon, MapPinIcon, PackageIcon, UserRoundCogIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "cn";
import { Link, usePathname } from "@/i18n/navigation";
import { routes } from "@/lib/routes";
import { SignOutButton } from "./sign-out-button";

/** Account sidebar (desktop) / scrollable tabs (mobile). */
export function AccountNav({ wishlistEnabled }: { wishlistEnabled: boolean }) {
  const t = useTranslations("customer");
  const pathname = usePathname();
  const items = [
    { href: routes.account(), label: t("orders"), Icon: PackageIcon, exact: true },
    { href: routes.accountEdit(), label: t("editAccount"), Icon: UserRoundCogIcon },
    { href: routes.addresses(), label: t("addressBook"), Icon: MapPinIcon },
    ...(wishlistEnabled ? [{ href: routes.wishlist(), label: t("wishlist"), Icon: HeartIcon }] : []),
  ];
  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav aria-label={t("account")} className="flex flex-col gap-4">
      <ul className="-mx-4 flex gap-1 overflow-x-auto px-4 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:px-0">
        {items.map(({ href, label, Icon, exact }) => (
          <li key={href} className="shrink-0">
            <Link
              href={href}
              aria-current={isActive(href, exact) ? "page" : undefined}
              className={cn(
                "flex h-10 items-center gap-3 rounded-md px-3 text-sm transition-colors",
                isActive(href, exact) ? "bg-muted font-medium" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
              )}
            >
              <Icon aria-hidden className="size-4" />
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="hidden lg:block">
        <SignOutButton />
      </div>
    </nav>
  );
}
