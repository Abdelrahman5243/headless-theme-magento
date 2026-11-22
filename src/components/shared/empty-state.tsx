"use client";

import { useTranslations } from "next-intl";
import type { MessageKey } from "@/i18n/types";

/** The one empty-list UI. */
export function EmptyState({ message }: { message: MessageKey }) {
  const t = useTranslations();
  return <p className="py-8 text-muted">{t(message)}</p>;
}
