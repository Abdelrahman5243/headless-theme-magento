"use client";

import { useFormatter, useTranslations } from "next-intl";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingState } from "@/components/shared/loading-state";
import { Price } from "@/components/shared/price";
import { Link } from "@/i18n/navigation";
import { routes } from "@/lib/routes";
import { useStore } from "@/lib/store/client";
import { useCustomerOrder, useSignInRedirect } from "../hooks/use-customer";

/** Private: loads in the browser; only the signed-in customer's orders match. */
export function OrderDetailsView({ number }: { number: string }) {
  const t = useTranslations("customer");
  const format = useFormatter();
  const { intlLocale } = useStore().store;
  const { order, signedOut, loading, error, refetch } = useCustomerOrder(number);
  const redirecting = useSignInRedirect(signedOut);

  if (loading || redirecting) return <LoadingState />;
  if (error) return <ErrorState error={error} onRetry={() => refetch()} />;

  const back = (
    <Link href={routes.account()} className="underline">
      {t("backToAccount")}
    </Link>
  );
  if (!order) {
    return (
      <div>
        <EmptyState message="customer.orderNotFound" />
        {back}
      </div>
    );
  }

  const address = order.shipping_address;
  const items = (order.items ?? []).filter((item) => item !== null);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">{t("orderTitle", { number: order.number })}</h1>
        <p className="text-muted">
          {format.dateTime(new Date(order.order_date.replace(" ", "T")), { dateStyle: "long" })} · {order.status}
        </p>
      </div>

      <section>
        <h2 className="mb-2 text-lg font-semibold">{t("items")}</h2>
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="text-start">{t("items")}</th>
              <th className="text-start">{t("qty")}</th>
              <th className="text-start">{t("price")}</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>
                  {item.product_url_key ? (
                    <Link href={routes.product(item.product_url_key)}>{item.product_name}</Link>
                  ) : (
                    item.product_name
                  )}
                </td>
                <td>{item.quantity_ordered}</td>
                <td><Price money={item.product_sale_price} intlLocale={intlLocale} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="flex flex-col gap-1">
        <p className="flex justify-between"><span>{t("subtotal")}</span><Price money={order.total?.subtotal} intlLocale={intlLocale} /></p>
        <p className="flex justify-between"><span>{t("shipping")}</span><Price money={order.total?.total_shipping} intlLocale={intlLocale} /></p>
        <p className="flex justify-between font-semibold"><span>{t("total")}</span><Price money={order.total?.grand_total} intlLocale={intlLocale} /></p>
      </section>

      <div className="grid gap-6 sm:grid-cols-3">
        {address && (
          <section>
            <h2 className="font-semibold">{t("shippingAddress")}</h2>
            <address className="not-italic">
              {address.firstname} {address.lastname}
              <br />
              {address.street.filter(Boolean).join(", ")}
              <br />
              {[address.city, address.region].filter(Boolean).join(", ")}
              {address.telephone && (
                <>
                  <br />
                  <bdi>{address.telephone}</bdi>
                </>
              )}
            </address>
          </section>
        )}
        {order.shipping_method && (
          <section>
            <h2 className="font-semibold">{t("shippingMethod")}</h2>
            <p>{order.shipping_method}</p>
          </section>
        )}
        {order.payment_methods?.[0]?.name && (
          <section>
            <h2 className="font-semibold">{t("paymentMethod")}</h2>
            <p>{order.payment_methods[0].name}</p>
          </section>
        )}
      </div>

      {back}
    </div>
  );
}
