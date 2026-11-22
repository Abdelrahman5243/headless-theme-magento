import { getTranslations } from "next-intl/server";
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
    <main className="mx-auto w-full max-w-5xl px-4">
      <h1 className="py-4 text-2xl font-semibold">{t("title")}</h1>
      <CartSummary />
    </main>
  );
}
