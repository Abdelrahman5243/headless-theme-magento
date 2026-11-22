import { Fragment } from "react";
import { useTranslations } from "next-intl";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Link } from "@/i18n/navigation";
import { routes } from "@/lib/routes";

export type Crumb = { label: string; href?: string };

/** Home › … › current. Last crumb is the current page (no link). */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const t = useTranslations("nav");
  const all: Crumb[] = [{ label: t("home"), href: routes.home() }, ...items];
  return (
    <Breadcrumb className="pt-6">
      <BreadcrumbList>
        {all.map((crumb, i) => (
          // Separator is its own <li> (aria-hidden): a sibling, never nested.
          <Fragment key={`${crumb.label}-${i}`}>
            {i > 0 && <BreadcrumbSeparator className="rtl:rotate-180" />}
            <BreadcrumbItem>
              {crumb.href && i < all.length - 1 ? (
                <BreadcrumbLink asChild>
                  <Link href={crumb.href}>{crumb.label}</Link>
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
              )}
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
