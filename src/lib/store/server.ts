import "server-only";
import { print } from "graphql";
import { cacheLife, cacheTag } from "next/cache";
import { notFound } from "next/navigation";
import type { AvailableStoresQuery as AvailableStoresData } from "@/lib/graphql/generated/graphql";
import { executeMagento, magentoFetch } from "@/lib/graphql/server/magento-fetch";
import { getDirection } from "./direction";
import { AvailableStoresQuery, StoreBrandingQuery } from "./queries";
import type { Locale, StoreBranding, StoreView } from "./types";

type RawStore = NonNullable<NonNullable<AvailableStoresData["availableStores"]>[number]>;

/**
 * URL segment = language of the Magento locale ("en_US" -> "en"). If two Store
 * Views share a language, the later one falls back to its store code.
 */
function toStoreViews(raw: RawStore[]): StoreView[] {
  const used = new Set<string>();
  return [...raw]
    .sort((a, b) => (a.store_sort_order ?? 0) - (b.store_sort_order ?? 0))
    .map((store) => {
      const intlLocale = (store.locale ?? "en_US").replace("_", "-");
      const language = new Intl.Locale(intlLocale).language;
      const locale = used.has(language) ? store.store_code! : language;
      used.add(locale);
      return {
        locale,
        storeCode: store.store_code!,
        label: store.store_name ?? locale,
        storeName: store.store_group_name?.trim() || store.store_name || locale,
        intlLocale,
        direction: getDirection(intlLocale),
        isDefault: Boolean(store.is_default_store),
        timeZone: store.timezone ?? "UTC",
      };
    });
}

/** The Store View list comes from Magento; nothing is hardcoded. */
export async function getStores(): Promise<StoreView[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("stores");

  // No Store header: Magento answers for its default Store View.
  const result = await executeMagento({ query: print(AvailableStoresQuery) });
  const data = result.data as AvailableStoresData | undefined;
  const raw = (data?.availableStores ?? []).filter(
    (store): store is RawStore => Boolean(store?.store_code),
  );
  if (raw.length === 0) throw new Error("Magento returned no Store Views");
  return toStoreViews(raw);
}

export async function getStore(locale: string): Promise<StoreView | null> {
  return (await getStores()).find((store) => store.locale === locale) ?? null;
}

export async function getDefaultStore(): Promise<StoreView> {
  const stores = await getStores();
  return stores.find((store) => store.isDefault) ?? stores[0];
}

/** For routes: resolves the Store View or responds with 404. */
export async function requireStore(locale: string): Promise<StoreView> {
  const store = await getStore(locale);
  if (!store) notFound();
  return store;
}

export async function getStoreBranding(locale: Locale): Promise<StoreBranding> {
  "use cache";
  cacheLife("hours");
  cacheTag(`store-branding:${locale}`);

  const data = await magentoFetch({ query: StoreBrandingQuery, locale });
  const config = data.storeConfig;
  return {
    defaultTitle: config?.default_title?.trim() ?? "",
    titlePrefix: config?.title_prefix?.trim() ?? "",
    titleSuffix: config?.title_suffix?.trim() ?? "",
    copyright: config?.copyright?.trim() ?? "",
  };
}
