import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Button } from "@/components/ui/button";
import { AddToCartButton } from "@/features/cart";
import { WishlistButton } from "@/features/wishlist";
import { isWishlistEnabled } from "@/features/wishlist/services/wishlist-config";
import {
  getProduct,
  getProductAlternates,
  getProductUrlKeys,
  ProductGallery,
  ProductPrice,
} from "@/features/catalog";
import { enterLocale, findLocaleStore } from "@/i18n/server";
import { routes, toLanguageAlternates } from "@/lib/routes";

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
  const name = product.name ?? "";

  const gallery = (product.media_gallery ?? [])
    .filter((m) => m?.url && !m.disabled)
    .sort((a, b) => (a!.position ?? 0) - (b!.position ?? 0))
    .map((m) => ({ url: m!.url!, label: m!.label ?? "" }));
  const images = gallery.length > 0 ? gallery : product.image?.url ? [{ url: product.image.url, label: product.image.label ?? "" }] : [];

  // Deepest category with a URL, for the breadcrumb trail.
  const category = (product.categories ?? [])
    .filter((c) => c?.url_path)
    .sort((a, b) => b!.url_path!.split("/").length - a!.url_path!.split("/").length)[0];

  return (
    <main className="container-page">
      <Breadcrumbs
        items={[
          ...(category ? [{ label: category.name ?? "", href: routes.category(category.url_path!) }] : []),
          { label: name },
        ]}
      />
      <div className="grid gap-8 pt-6 lg:grid-cols-2 lg:gap-14">
        <ProductGallery images={images} name={name} />
        <div className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{name}</h1>
            {product.sku && <p className="text-sm text-muted-foreground">{t("sku", { sku: product.sku })}</p>}
          </div>
          <ProductPrice priceRange={product.price_range} intlLocale={store.intlLocale} size="lg" />
          <p className={inStock ? "flex items-center gap-2 text-sm text-success" : "flex items-center gap-2 text-sm text-muted-foreground"}>
            <span aria-hidden className={inStock ? "size-2 rounded-full bg-success" : "size-2 rounded-full bg-muted-foreground"} />
            {t(inStock ? "inStock" : "outOfStock")}
          </p>
          {product.short_description?.html && (
            <div
              className="prose prose-sm prose-neutral max-w-none text-muted-foreground"
              dangerouslySetInnerHTML={{ __html: product.short_description.html }}
            />
          )}
          <div className="flex flex-col gap-3 border-t pt-5">
            {product.sku && inStock ? (
              <AddToCartButton sku={product.sku} withQuantity />
            ) : (
              <Button size="lg" disabled>
                {t("soldOut")}
              </Button>
            )}
            {product.sku && wishlistEnabled && <WishlistButton sku={product.sku} />}
          </div>
        </div>
      </div>

      {product.description?.html && (
        <section className="mt-16 border-t pt-10">
          <h2 className="mb-4 text-xl font-semibold">{t("details")}</h2>
          {/* Magento-authored product HTML (trusted admin content). */}
          <div
            className="prose prose-neutral max-w-3xl"
            dangerouslySetInnerHTML={{ __html: product.description.html }}
          />
        </section>
      )}
    </main>
  );
}
