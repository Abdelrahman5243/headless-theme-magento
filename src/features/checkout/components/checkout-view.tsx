"use client";

import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingState } from "@/components/shared/loading-state";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { routes } from "@/lib/routes";
import { useCheckoutCart } from "../hooks/use-checkout";
import type { AddressConfig } from "@/features/address";
import { useCustomerSummary } from "@/features/customer/hooks/use-customer";
import { OrderSummary } from "./order-summary";
import { PaymentMethodStep } from "./payment-method-step";
import { CheckoutStep } from "./checkout-step";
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
      <EmptyState
        message="cart.empty"
        action={
          <Button asChild variant="outline">
            <Link href={routes.home()}>{t("success.continue")}</Link>
          </Button>
        }
      />
    );
  }

  const address = cart.shipping_addresses[0];

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_24rem]">
      <div className="flex flex-col gap-8">
        <CheckoutStep number={1} title={t("shippingAddress")} done={Boolean(address)}>
          <ShippingAddressForm config={config} cart={cart} signedIn={customer !== null} />
        </CheckoutStep>
        {address && (
          <CheckoutStep number={2} title={t("shippingMethod")} done={Boolean(address.selected_shipping_method)}>
            <ShippingMethodStep cart={cart} />
          </CheckoutStep>
        )}
        {address?.selected_shipping_method && (
          <CheckoutStep number={3} title={t("paymentMethod")} done={Boolean(cart.selected_payment_method?.code)}>
            <PaymentMethodStep cart={cart} />
          </CheckoutStep>
        )}
      </div>
      <OrderSummary cart={cart} />
    </div>
  );
}
