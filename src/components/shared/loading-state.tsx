"use client";

import { useTranslations } from "next-intl";
import { Spinner } from "@/components/ui/spinner";

/** The one loading UI for client data (route loading.tsx files use skeletons). */
export function LoadingState() {
  const t = useTranslations("common");
  return (
    <div className="flex min-h-40 items-center justify-center gap-2 py-12 text-sm text-muted-foreground">
      <Spinner label={t("loading")} />
      <span aria-hidden>{t("loading")}</span>
    </div>
  );
}
