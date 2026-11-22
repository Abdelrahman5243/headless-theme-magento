"use client";

import type { MouseEvent } from "react";
import { getPathname, usePathname } from "@/i18n/navigation";
import type { Locale } from "@/lib/store";
import { useStore } from "@/lib/store/client";

/**
 * Pages declare their equivalent URL per locale as hreflang alternates
 * (metadata). The switcher follows those, because URL keys can differ per
 * Store View. Pages that declare alternates but lack the target locale send
 * the user to that locale's home. `href` (same path, other locale) is the
 * no-JS fallback. Languages and labels come from Magento (StoreProvider).
 */
function resolveTarget(target: Locale): string | null {
  const alternate = document.querySelector<HTMLLinkElement>(
    `link[rel="alternate"][hreflang="${target}"]`,
  );
  if (alternate) {
    const url = new URL(alternate.href);
    return url.pathname + url.search;
  }
  const hasAlternates = document.querySelector('link[rel="alternate"][hreflang]');
  return hasAlternates ? getPathname({ locale: target, href: "/" }) : null;
}

export function LanguageSwitcher() {
  const pathname = usePathname();
  const { store, stores } = useStore();

  function handleClick(event: MouseEvent<HTMLAnchorElement>, target: Locale) {
    const resolved = resolveTarget(target);
    if (!resolved) return;
    event.preventDefault();
    // Locales use different root layouts, so this is a full navigation anyway;
    // next-intl's proxy stores the choice in the NEXT_LOCALE cookie.
    window.location.assign(resolved);
  }

  return (
    <ul>
      {stores
        .filter((s) => s.locale !== store.locale)
        .map((s) => (
          <li key={s.locale}>
            <a
              href={getPathname({ locale: s.locale, href: pathname })}
              hrefLang={s.locale}
              lang={s.intlLocale}
              onClick={(event) => handleClick(event, s.locale)}
            >
              {s.label}
            </a>
          </li>
        ))}
    </ul>
  );
}
