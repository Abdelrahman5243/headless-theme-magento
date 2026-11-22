"use client";

import type { ReactNode } from "react";
import { InboxIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import type { MessageKey } from "@/i18n/types";

/** The one empty-list UI; `action` is an optional next step (e.g. a link). */
export function EmptyState({ message, action }: { message: MessageKey; action?: ReactNode }) {
  const t = useTranslations();
  return (
    <div className="flex flex-col items-center gap-3 py-16 text-center">
      <InboxIcon aria-hidden className="size-10 text-muted-foreground/50" />
      <p className="text-muted-foreground">{t(message)}</p>
      {action}
    </div>
  );
}
