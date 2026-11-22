import Form from "next/form";
import { SearchIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import type { Locale } from "@/lib/store";
import { routes } from "@/lib/routes";

/** GET form: works without JavaScript; with JS, next/form navigates client-side. */
export async function SearchForm({
  locale,
  defaultValue = "",
  size = "default",
}: {
  locale: Locale;
  defaultValue?: string;
  size?: "default" | "lg";
}) {
  const t = await getTranslations({ locale, namespace: "search" });
  const height = size === "lg" ? "h-12 text-base" : "h-10 text-sm";
  return (
    <Form action={getPathname({ locale, href: routes.search() })} role="search" className="relative w-full">
      <label htmlFor={`search-q-${size}`} className="sr-only">
        {t("label")}
      </label>
      <SearchIcon aria-hidden className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <input
        id={`search-q-${size}`}
        type="search"
        name="q"
        defaultValue={defaultValue}
        placeholder={t("placeholder")}
        enterKeyHint="search"
        className={`${height} w-full rounded-full border border-input bg-muted/50 ps-10 pe-24 outline-none transition-colors focus:border-ring focus:bg-background`}
      />
      <button
        type="submit"
        className="absolute end-1 top-1/2 h-[calc(100%-0.5rem)] -translate-y-1/2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/85"
      >
        {t("submit")}
      </button>
    </Form>
  );
}
