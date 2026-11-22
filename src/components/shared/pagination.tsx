import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "cn";
import { Link } from "@/i18n/navigation";

type Props = {
  currentPage: number;
  totalPages: number;
  /** Locale-less href for a page number (from `lib/routes`). */
  hrefFor: (page: number) => string;
};

/** Pages to show: first, last, and a window around the current page. */
function pageWindow(current: number, total: number): (number | "gap")[] {
  const pages = new Set([1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  return sorted.flatMap((page, i) => (i > 0 && page - sorted[i - 1] > 1 ? ["gap" as const, page] : [page]));
}

const item = "flex size-10 items-center justify-center rounded-md text-sm tabular-nums";

/** The one pagination: crawlable links, server-rendered (no JS). */
export function Pagination({ currentPage, totalPages, hrefFor }: Props) {
  const t = useTranslations("common");
  if (totalPages <= 1) return null;

  return (
    <nav aria-label={t("pageOf", { page: currentPage, total: totalPages })} className="flex justify-center py-10">
      <ul className="flex items-center gap-1">
        <li>
          {currentPage > 1 ? (
            <Link href={hrefFor(currentPage - 1)} rel="prev" aria-label={t("previous")} className={cn(item, "hover:bg-muted")}>
              <ChevronLeftIcon aria-hidden className="size-4 rtl:rotate-180" />
            </Link>
          ) : (
            <span aria-hidden className={cn(item, "opacity-30")}>
              <ChevronLeftIcon className="size-4 rtl:rotate-180" />
            </span>
          )}
        </li>
        {pageWindow(currentPage, totalPages).map((page, i) =>
          page === "gap" ? (
            <li key={`gap-${i}`} aria-hidden className={cn(item, "text-muted-foreground")}>
              …
            </li>
          ) : (
            <li key={page}>
              <Link
                href={hrefFor(page)}
                aria-current={page === currentPage ? "page" : undefined}
                className={cn(item, page === currentPage ? "bg-primary text-primary-foreground" : "hover:bg-muted")}
              >
                {page}
              </Link>
            </li>
          ),
        )}
        <li>
          {currentPage < totalPages ? (
            <Link href={hrefFor(currentPage + 1)} rel="next" aria-label={t("next")} className={cn(item, "hover:bg-muted")}>
              <ChevronRightIcon aria-hidden className="size-4 rtl:rotate-180" />
            </Link>
          ) : (
            <span aria-hidden className={cn(item, "opacity-30")}>
              <ChevronRightIcon className="size-4 rtl:rotate-180" />
            </span>
          )}
        </li>
      </ul>
    </nav>
  );
}
