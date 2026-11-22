import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Price } from "@/components/shared/price";
import { AddToCartButton } from "@/features/cart";
import { WishlistButton } from "@/features/wishlist";
import { isWishlistEnabled } from "@/features/wishlist/services/wishlist-config";
import {
  getProduct,
  getProductAlternates,
  getProductUrlKeys,
} from "@/features/catalog";
import { enterLocale, findLocaleStore } from "@/i18n/server";
import { toLanguageAlternates } from "@/lib/routes";

type Params = PageProps<"/[locale]/product/[urlKey]">["params"];

async function resolveParams(params: Params) {
  const { locale, urlKey } = await params;
  const store = await enterLocale(locale);
  return { locale, urlKey, store };
}

export async function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  if (!(await findLocaleStore(params.locale))) return [];
  const urlKeys = await getProductUrlKeys(params.locale);
  return urlKeys.map((urlKey) => ({ urlKey }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale, urlKey } = await resolveParams(params);
  const product = await getProduct(locale, urlKey);
  if (!product) return {};

  const alternates = product.sku
    ? await getProductAlternates(product.sku)
    : {};
  return {
    title: product.meta_title || product.name,
    description: product.meta_description,
    alternates: {
      canonical: alternates[locale],
      languages: toLanguageAlternates(alternates),
    },
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/[locale]/product/[urlKey]">) {
  const { locale, urlKey, store } = await resolveParams(params);
  const product = await getProduct(locale, urlKey);
  if (!product) notFound();
  const [t, wishlistEnabled] = await Promise.all([
    getTranslations({ locale, namespace: "catalog" }),
    isWishlistEnabled(locale),
  ]);
  const inStock = product.stock_status === "IN_STOCK";

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col items-start gap-3 px-4 py-8">
      <h1 className="text-2xl font-semibold">{product.name}</h1>
      <Price
        money={product.price_range.minimum_price.final_price}
        intlLocale={store.intlLocale}
      />
      <p>{t(inStock ? "inStock" : "outOfStock")}</p>
      {product.sku && inStock && <AddToCartButton sku={product.sku} />}
      {product.sku && wishlistEnabled && <WishlistButton sku={product.sku} />}
    </main>
  );
}
