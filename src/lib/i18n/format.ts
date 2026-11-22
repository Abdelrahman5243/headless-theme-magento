/** Locale-aware currency formatting. `intlLocale` comes from the Store View. */
export function formatPrice(
  intlLocale: string,
  value: number,
  currency: string,
): string {
  return new Intl.NumberFormat(intlLocale, { style: "currency", currency }).format(
    value,
  );
}
