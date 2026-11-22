"use client";

import { useFormatter, useTranslations } from "next-intl";
import { ErrorState } from "@/components/shared/error-state";
import { EmptyState } from "@/components/shared/empty-state";
import { LoadingState } from "@/components/shared/loading-state";
import { Price } from "@/components/shared/price";
import { Link } from "@/i18n/navigation";
import { routes } from "@/lib/routes";
import { useStore } from "@/lib/store/client";
import { useCustomerAccount, useSignInRedirect } from "../hooks/use-customer";
import { SignOutButton } from "./sign-out-button";

/** Private page: data loads in the browser; signed-out visitors go to sign-in. */
export function AccountView() {
  const t = useTranslations("customer");
  const format = useFormatter();
  const { intlLocale } = useStore().store;
  const { customer, loading, error, refetch } = useCustomerAccount();

  const redirecting = useSignInRedirect(!loading && !error && !customer);

  if (loading || redirecting) return <LoadingState />;
  if (error || !customer) return <ErrorState error={error} onRetry={() => refetch()} />;

  const orders = (customer.orders?.items ?? []).filter((order) => order !== null);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-lg">{t("welcome", { name: customer.firstname ?? "" })}</p>
          <p className="text-sm text-muted" dir="ltr">{customer.email}</p>
        </div>
        <SignOutButton />
      </div>

      <nav className="flex gap-4">
        <Link href={routes.accountEdit()} className="underline">{t("editAccount")}</Link>
        <Link href={routes.addresses()} className="underline">{t("addressBook")}</Link>
        <Link href={routes.wishlist()} className="underline">{t("wishlist")}</Link>
      </nav>

      <section>
        <h2 className="mb-2 text-lg font-semibold">{t("orders")}</h2>
        {orders.length === 0 ? (
          <EmptyState message="customer.noOrders" />
        ) : (
          <table className="w-full text-start text-sm">
            <thead>
              <tr>
                <th className="text-start">{t("orderNumber")}</th>
                <th className="text-start">{t("date")}</th>
                <th className="text-start">{t("status")}</th>
                <th className="text-start">{t("total")}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td><bdi>{order.number}</bdi></td>
                  <td>{format.dateTime(new Date(order.order_date.replace(" ", "T")), { dateStyle: "medium" })}</td>
                  <td>{order.status}</td>
                  <td><Price money={order.total?.grand_total} intlLocale={intlLocale} /></td>
                  <td>
                    <Link href={routes.order(order.number)} className="underline">{t("viewOrder")}</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
