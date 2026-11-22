"use client";

import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingState } from "@/components/shared/loading-state";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { routes } from "@/lib/routes";
import { useCheckoutCart } from "../hooks/use-checkout";
import type { AddressConfig } from "@/features/address";
import { useCustomerSummary } from "@/features/customer/hooks/use-customer";
import { OrderSummary } from "./order-summary";
import { PaymentMethodStep } from "./payment-method-step";
import { ShippingAddressForm } from "./shipping-address-form";
import { ShippingMethodStep } from "./shipping-method-step";

/**
 * One-page checkout. Each step unlocks the next as Magento confirms it:
 * address -> shipping methods -> payment methods -> place order.
 */
export function CheckoutView({ config }: { config: AddressConfig }) {
  const t = useTranslations("checkout");
  const { cart, loading, error, refetch } = useCheckoutCart();
  const { customer, loading: loadingCustomer } = useCustomerSummary();

  if ((loading && !cart) || loadingCustomer) return <LoadingState />;
  if (error && !cart) return <ErrorState error={error} onRetry={() => refetch()} />;
  if (!cart || !cart.total_quantity) {
    return (
      <div>
        <EmptyState message="cart.empty" />
        <Link href={routes.home()} className="underline">
          {t("success.continue")}
        </Link>
      </div>
    );
  }

  const address = cart.shipping_addresses[0];

  return (
    <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
      <div className="flex flex-col gap-8">
        <ShippingAddressForm config={config} cart={cart} signedIn={customer !== null} />
        {address && <ShippingMethodStep cart={cart} />}
        {address?.selected_shipping_method && <PaymentMethodStep cart={cart} />}
      </div>
      <OrderSummary cart={cart} />
    </div>
  );
}
