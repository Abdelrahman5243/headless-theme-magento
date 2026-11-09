import { LOCALES, type Locale } from "@/lib/config/store";

/** The only place storefront URLs are built. */
export const routes = {
  home: (locale: Locale) => `/${locale}`,
  cart: (locale: Locale) => `/${locale}/cart`,
  product: (locale: Locale, urlKey: string) => `/${locale}/product/${urlKey}`,
  category: (locale: Locale, urlPath: string, page = 1) =>
    `/${locale}/category/${urlPath}${page > 1 ? `?page=${page}` : ""}`,
};

/** Replaces the locale prefix of a pathname. Used only as a fallback. */
export function swapLocale(pathname: string, target: Locale): string {
  const [, first, ...rest] = pathname.split("/");
  const tail = LOCALES.includes(first as Locale) ? rest : [first, ...rest];
  return ["", target, ...tail].filter((s, i) => i === 0 || s).join("/");
}

/** Builds `alternates.languages` for metadata from per-locale paths. */
export function toLanguageAlternates(
  paths: Partial<Record<Locale, string>>,
): Record<string, string> {
  return Object.fromEntries(
    Object.entries(paths).filter(([, path]) => Boolean(path)),
  ) as Record<string, string>;
}
