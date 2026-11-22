import "server-only";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { findLocaleStore } from "./server";
import type { MessageKey } from "./types";

/** Translated title + noindex: the metadata of every private/utility page. */
export async function privatePageMetadata(locale: string, title: MessageKey): Promise<Metadata> {
  if (!(await findLocaleStore(locale))) return {};
  const t = await getTranslations({ locale });
  return { title: t(title), robots: { index: false } };
}
