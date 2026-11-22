import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { CheckoutView } from "@/features/checkout";
import { getAddressConfig } from "@/features/address/services/get-address-config";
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
    getAddressConfig(locale),
    getTranslations({ locale, namespace: "checkout" }),
  ]);

  return (
    <main className="container-page pb-8">
      <PageHeader title={t("title")} />
      <CheckoutView config={config} />
    </main>
  );
}
