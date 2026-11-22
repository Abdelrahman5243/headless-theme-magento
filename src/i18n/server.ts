import "server-only";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { StoreView } from "@/lib/store";
import { getStore, getStores } from "@/lib/store/server";
import { routing } from "./routing";

/** Store Views that are routable: in Magento AND with translation files. */
export async function getRoutedStores(): Promise<StoreView[]> {
  return (await getStores()).filter((store) =>
    hasLocale(routing.locales, store.locale),
  );
}

/** Store View for a locale, or null if not routable (for metadata). */
export async function findLocaleStore(locale: string): Promise<StoreView | null> {
  return hasLocale(routing.locales, locale) ? getStore(locale) : null;
}

/**
 * Entry point of every [locale] layout and page: validates the locale
 * (translations + Magento Store View), registers it with next-intl for static
 * rendering, and returns the Store View. Responds 404 otherwise.
 */
export async function enterLocale(locale: string): Promise<StoreView> {
  const store = await findLocaleStore(locale);
  if (!store) notFound();
  setRequestLocale(locale);
  return store;
}
