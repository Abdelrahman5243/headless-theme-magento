import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/features/cart";
import {
  getProduct,
  getProductAlternates,
  getProductUrlKeys,
} from "@/features/catalog";
import { isLocale } from "@/lib/config/store";
import { toLanguageAlternates } from "@/lib/routes";

type Params = PageProps<"/[locale]/product/[urlKey]">["params"];

async function resolveParams(params: Params) {
  const { locale, urlKey } = await params;
  if (!isLocale(locale)) notFound();
  return { locale, urlKey };
}

export async function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) return [];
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

/** Temporary: renders raw data until the product UI is built. */
export default async function ProductPage({
  params,
}: PageProps<"/[locale]/product/[urlKey]">) {
  const { locale, urlKey } = await resolveParams(params);
  const product = await getProduct(locale, urlKey);
  if (!product) notFound();

  return (
    <main>
      <h1>{product.name}</h1>
      {product.sku && <AddToCartButton sku={product.sku} />}
      <pre>{JSON.stringify(product, null, 2)}</pre>
    </main>
  );
}
