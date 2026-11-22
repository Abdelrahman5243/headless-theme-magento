import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { WishlistView } from "@/features/wishlist";
import { isWishlistEnabled } from "@/features/wishlist/services/wishlist-config";
import { privatePageMetadata } from "@/i18n/metadata";
import { enterLocale } from "@/i18n/server";

type Props = PageProps<"/[locale]/account/wishlist">;

export async function generateMetadata({ params }: Props) {
  return privatePageMetadata((await params).locale, "wishlist.title");
}

export default async function WishlistPage({ params }: Props) {
  const { locale } = await params;
  await enterLocale(locale);
  if (!(await isWishlistEnabled(locale))) notFound();
  const t = await getTranslations({ locale, namespace: "wishlist" });
  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-16">
      <h1 className="py-4 text-2xl font-semibold">{t("title")}</h1>
      <WishlistView />
    </main>
  );
}
