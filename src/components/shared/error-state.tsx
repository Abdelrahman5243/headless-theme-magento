"use client";

import { TriangleAlertIcon } from "lucide-react";
import { useTranslations } from "next-intl";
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
export function ErrorState({ error, message, title = "errors.title", onRetry, showHomeLink = false }: Props) {
  const t = useTranslations();

  return (
    <section className="mx-auto flex max-w-md flex-col items-center gap-4 py-16 text-center">
      <TriangleAlertIcon aria-hidden className="size-10 text-muted-foreground/60" />
      <h2 className="text-xl font-semibold">{t(title)}</h2>
      <p role="alert" className="text-muted-foreground">
        {t(message ?? errorMessageKey(error))}
      </p>
      <div className="flex gap-3">
        {onRetry && <Button onClick={onRetry}>{t("common.retry")}</Button>}
        {showHomeLink && (
          <Button asChild variant="outline">
            <Link href={routes.home()}>{t("common.backHome")}</Link>
          </Button>
        )}
      </div>
    </section>
  );
}
