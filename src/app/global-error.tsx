"use client";

import { usePathname } from "next/navigation";
import ar from "@/messages/ar";
import en, { type Messages } from "@/messages/en";
import { getDirection } from "@/lib/store";

const allMessages: Record<string, Messages> = { en, ar };

/**
 * Last-resort boundary for failures in the root layout itself (e.g. Magento
 * unreachable while loading Store Views). It replaces the layout: no
 * providers, no global CSS, no backend data. Language comes from the URL.
 */
export default function GlobalError({ retry }: { retry: () => void }) {
  const segment = usePathname()?.split("/")[1] ?? "";
  const language = segment in allMessages ? segment : "en";
  const { errors, common } = allMessages[language];

  return (
    <html lang={language} dir={getDirection(language)}>
      <body style={{ fontFamily: "system-ui, sans-serif", padding: 32 }}>
        <title>{errors.title}</title>
        <h1>{errors.title}</h1>
        <p>{errors.generic}</p>
        <button type="button" onClick={() => retry()}>
          {common.retry}
        </button>
      </body>
    </html>
  );
}
