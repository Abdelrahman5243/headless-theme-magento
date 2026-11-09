"use client";

import type { MouseEvent } from "react";
import { usePathname } from "next/navigation";
import { LOCALES, STORE_CONFIG, type Locale } from "@/lib/config/store";
import { swapLocale } from "@/lib/routes";

/**
 * Pages declare their equivalent URL per locale as hreflang alternates
 * (metadata). The switcher follows those, because URL keys can differ per
 * Store View. Pages that declare alternates but lack the target locale send
 * the user to that locale's home. `href` is a prefix swap for no-JS fallback.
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
  return hasAlternates ? `/${target}` : null;
}

export function LanguageSwitcher({ current }: { current: Locale }) {
  const pathname = usePathname();

  function handleClick(event: MouseEvent<HTMLAnchorElement>, target: Locale) {
    const resolved = resolveTarget(target);
    if (!resolved) return;
    event.preventDefault();
    // Locales use different root layouts, so this is a full navigation anyway.
    window.location.assign(resolved);
  }

  return (
    <ul>
      {LOCALES.filter((locale) => locale !== current).map((locale) => (
        <li key={locale}>
          <a
            href={swapLocale(pathname, locale)}
            hrefLang={locale}
            lang={locale}
            onClick={(event) => handleClick(event, locale)}
          >
            {STORE_CONFIG[locale].label}
          </a>
        </li>
      ))}
    </ul>
  );
}
