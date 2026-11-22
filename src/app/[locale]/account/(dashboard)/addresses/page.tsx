import { getTranslations } from "next-intl/server";
import { getAddressConfig } from "@/features/address/services/get-address-config";
import { AddressBookView } from "@/features/customer";
import { privatePageMetadata } from "@/i18n/metadata";
import { enterLocale } from "@/i18n/server";

type Props = PageProps<"/[locale]/account/addresses">;

export async function generateMetadata({ params }: Props) {
  return privatePageMetadata((await params).locale, "address.book.title");
}

/** Countries/regions/rules render on the server; the addresses load privately. */
export default async function AddressesPage({ params }: Props) {
  const { locale } = await params;
  await enterLocale(locale);
  const [t, config] = await Promise.all([
    getTranslations({ locale, namespace: "address.book" }),
    getAddressConfig(locale),
  ]);
  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-xl font-semibold">{t("title")}</h1>
      <AddressBookView config={config} />
    </section>
  );
}
