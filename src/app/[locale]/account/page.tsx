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
    <main className="mx-auto w-full max-w-5xl px-4 pb-16">
      <h1 className="py-4 text-2xl font-semibold">{t("account")}</h1>
      <AccountView />
    </main>
  );
}
