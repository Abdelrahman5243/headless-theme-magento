import { getTranslations } from "next-intl/server";
import { CheckoutView } from "@/features/checkout";
import { getCheckoutConfig } from "@/features/checkout/services/get-checkout-config";
import { privatePageMetadata } from "@/i18n/metadata";
import { enterLocale } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/checkout">) {
  return privatePageMetadata((await params).locale, "checkout.title");
}

/**
 * Public config (countries, address rules) is rendered on the server and
 * cached; the private cart state loads in the browser.
 */
export default async function CheckoutPage({
  params,
}: PageProps<"/[locale]/checkout">) {
  const { locale } = await params;
  await enterLocale(locale);
  const [config, t] = await Promise.all([
    getCheckoutConfig(locale),
    getTranslations({ locale, namespace: "checkout" }),
  ]);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-16">
      <h1 className="py-4 text-2xl font-semibold">{t("title")}</h1>
      <CheckoutView config={config} />
    </main>
  );
}
