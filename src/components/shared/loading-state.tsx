"use client";

import { useTranslations } from "next-intl";
import { Spinner } from "@/components/ui/spinner";

/** The one loading UI: route `loading.tsx` files and client data hooks use it. */
export function LoadingState() {
  const t = useTranslations("common");
  return (
    <div className="flex items-center gap-2 py-8 text-muted">
      <Spinner label={t("loading")} />
      <span aria-hidden>{t("loading")}</span>
    </div>
  );
}
