"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { routes } from "@/lib/routes";

/** Reads `?order=` (client-side, inside a Suspense boundary). */
export function OrderConfirmation() {
  const t = useTranslations("checkout.success");
  const orderNumber = useSearchParams().get("order") ?? "";

  return (
    <section className="flex flex-col items-start gap-4 py-8">
      <h1 className="text-2xl font-semibold">{t("title")}</h1>
      {orderNumber && <p>{t("body", { number: orderNumber })}</p>}
      <Link href={routes.home()} className="underline">
        {t("continue")}
      </Link>
    </section>
  );
}
