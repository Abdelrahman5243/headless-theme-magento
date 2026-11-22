import { formatPrice } from "@/lib/i18n/format";

type Money = { value?: number | null; currency?: string | null } | null | undefined;

/**
 * Pure: works in Server and Client Components. `intlLocale` comes from the
 * Store View (server: `store.intlLocale`, client: `useStore().store.intlLocale`).
 * `<bdi>` isolates the amount's direction without forcing LTR in RTL pages.
 */
export function Price({ money, intlLocale }: { money: Money; intlLocale: string }) {
  if (money?.value == null || !money.currency) return null;
  return (
    <bdi className="tabular-nums">
      {formatPrice(intlLocale, money.value, money.currency)}
    </bdi>
  );
}
