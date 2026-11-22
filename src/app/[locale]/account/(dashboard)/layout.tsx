import { getTranslations } from "next-intl/server";
import { AccountNav } from "@/features/customer";
import { isWishlistEnabled } from "@/features/wishlist/services/wishlist-config";
import { enterLocale } from "@/i18n/server";

/** Signed-in area shell: sidebar + content. Pages guard sign-in themselves. */
export default async function AccountLayout({ children, params }: LayoutProps<"/[locale]/account">) {
  const { locale } = await params;
  await enterLocale(locale);
  const [t, wishlistEnabled] = await Promise.all([
    getTranslations({ locale, namespace: "customer" }),
    isWishlistEnabled(locale),
  ]);

  return (
    <main className="container-page pb-8">
      <p className="pt-8 pb-6 text-2xl font-semibold tracking-tight sm:text-3xl">{t("account")}</p>
      <div className="grid gap-8 lg:grid-cols-[14rem_1fr] lg:gap-12">
        <AccountNav wishlistEnabled={wishlistEnabled} />
        <div className="min-w-0">{children}</div>
      </div>
    </main>
  );
}
