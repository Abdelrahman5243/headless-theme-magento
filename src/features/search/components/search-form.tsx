import Form from "next/form";
import { getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import type { Locale } from "@/lib/store";
import { routes } from "@/lib/routes";

/** GET form: works without JavaScript; with JS, next/form navigates client-side. */
export async function SearchForm({
  locale,
  defaultValue = "",
}: {
  locale: Locale;
  defaultValue?: string;
}) {
  const t = await getTranslations({ locale, namespace: "search" });
  return (
    <Form action={getPathname({ locale, href: routes.search() })} role="search" className="flex gap-2">
      <label htmlFor="search-q" className="sr-only">
        {t("label")}
      </label>
      <input
        id="search-q"
        type="search"
        name="q"
        defaultValue={defaultValue}
        placeholder={t("placeholder")}
        className="rounded border border-border px-3 py-1"
      />
      <button type="submit" className="rounded border border-border px-3 py-1">
        {t("submit")}
      </button>
    </Form>
  );
}
