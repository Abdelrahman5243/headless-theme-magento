import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { CartSummary } from "@/features/cart";
import { privatePageMetadata } from "@/i18n/metadata";
import { enterLocale } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/cart">) {
  return privatePageMetadata((await params).locale, "cart.title");
}

/** Static shell; cart contents load in the browser (private data). */
export default async function CartPage({ params }: PageProps<"/[locale]/cart">) {
  const { locale } = await params;
  await enterLocale(locale);
  const t = await getTranslations({ locale, namespace: "cart" });

  return (
    <main className="container-page pb-8">
      <PageHeader title={t("title")} />
      <CartSummary />
    </main>
  );
}
