"use client";

import { useTranslations } from "next-intl";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import type { MessageKey } from "@/i18n/types";
import { errorMessageKey } from "@/lib/errors/messages";
import { routes } from "@/lib/routes";

type Props = {
  /** Thrown value; mapped to a translated message. Never shown raw. */
  error?: unknown;
  /** Explicit message, overriding the one derived from `error`. */
  message?: MessageKey;
  title?: MessageKey;
  onRetry?: () => void;
  showHomeLink?: boolean;
};

/** The one error UI: error.tsx, not-found.tsx and client components use it. */
export function ErrorState({
  error,
  message,
  title = "errors.title",
  onRetry,
  showHomeLink = false,
}: Props) {
  const t = useTranslations();

  return (
    <section className="flex flex-col items-start gap-4 py-8">
      <h2 className="text-lg font-semibold">{t(title)}</h2>
      <Alert tone="error">{t(message ?? errorMessageKey(error))}</Alert>
      <div className="flex gap-3">
        {onRetry && <Button onClick={onRetry}>{t("common.retry")}</Button>}
        {showHomeLink && (
          <Link href={routes.home()} className="underline">
            {t("common.backHome")}
          </Link>
        )}
      </div>
    </section>
  );
}
