import { getTranslations } from "next-intl/server";
import { AccountView } from "@/features/customer";
import { privatePageMetadata } from "@/i18n/metadata";
import { enterLocale } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/account">) {
  return privatePageMetadata((await params).locale, "customer.account");
}

/** Static shell; the customer's data loads in the browser (private). */
export default async function AccountPage({ params }: PageProps<"/[locale]/account">) {
  const { locale } = await params;
  await enterLocale(locale);
  const t = await getTranslations({ locale, namespace: "customer" });
  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-xl font-semibold">{t("orders")}</h1>
      <AccountView />
    </section>
  );
}
