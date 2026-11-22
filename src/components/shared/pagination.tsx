"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

type Props = {
  currentPage: number;
  totalPages: number;
  /** Locale-less hrefs, e.g. from `pageHrefs()` in lib/utils/pagination. */
  hrefs: { previous: string | null; next: string | null };
};

/** The one pagination UI. Links are crawlable (no JS needed). */
export function Pagination({ currentPage, totalPages, hrefs }: Props) {
  const t = useTranslations("common");
  if (totalPages <= 1) return null;

  return (
    <nav aria-label={t("pageOf", { page: currentPage, total: totalPages })} className="flex items-center gap-4 py-6">
      {hrefs.previous ? (
        <Link href={hrefs.previous} rel="prev" className="underline">
          {t("previous")}
        </Link>
      ) : (
        <span aria-hidden className="text-muted">{t("previous")}</span>
      )}
      <span>{t("pageOf", { page: currentPage, total: totalPages })}</span>
      {hrefs.next ? (
        <Link href={hrefs.next} rel="next" className="underline">
          {t("next")}
        </Link>
      ) : (
        <span aria-hidden className="text-muted">{t("next")}</span>
      )}
    </nav>
  );
}
