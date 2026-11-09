/**
 * Single source of truth for locale <-> Magento Store View mapping.
 * No other module may define Store View codes.
 */
export const STORE_CONFIG = {
  en: { locale: "en", storeCode: "default", direction: "ltr", label: "English" },
  ar: { locale: "ar", storeCode: "arabic", direction: "rtl", label: "العربية" },
} as const;

export type Locale = keyof typeof STORE_CONFIG;
export type StoreConfig = (typeof STORE_CONFIG)[Locale];

export const LOCALES = Object.keys(STORE_CONFIG) as Locale[];
export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string): value is Locale {
  return Object.hasOwn(STORE_CONFIG, value);
}

export function getStoreConfig(locale: Locale): StoreConfig {
  return STORE_CONFIG[locale];
}
