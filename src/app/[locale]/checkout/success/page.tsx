import { Suspense } from "react";
import { LoadingState } from "@/components/shared/loading-state";
import { OrderConfirmation } from "@/features/checkout";
import { privatePageMetadata } from "@/i18n/metadata";
import { enterLocale } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/checkout/success">) {
  return privatePageMetadata((await params).locale, "checkout.success.title");
}

/** Static shell; the order number is read from the URL in the browser. */
export default async function CheckoutSuccessPage({
  params,
}: PageProps<"/[locale]/checkout/success">) {
  const { locale } = await params;
  await enterLocale(locale);

  return (
    <main className="mx-auto w-full max-w-5xl px-4">
      <Suspense fallback={<LoadingState />}>
        <OrderConfirmation />
      </Suspense>
    </main>
  );
}
