/** URL segment of a Store View (e.g. "en"), derived from its Magento locale. */
export type Locale = string;

export type Direction = "ltr" | "rtl";

/** One Magento Store View, as loaded from `availableStores`. */
export type StoreView = {
  locale: Locale;
  /** Magento Store View code, sent as the `Store` header. */
  storeCode: string;
  /** Display name from Magento (`store_name`). */
  label: string;
  /** BCP 47 tag for Intl, from Magento's locale (e.g. "ar_SA" -> "ar-SA"). */
  intlLocale: string;
  direction: Direction;
  isDefault: boolean;
  /** IANA time zone configured in Magento (e.g. "Asia/Riyadh"). */
  timeZone: string;
};

/** Per-Store View page title parts from Magento's design configuration. */
export type StoreBranding = {
  defaultTitle: string;
  titlePrefix: string;
  titleSuffix: string;
};
