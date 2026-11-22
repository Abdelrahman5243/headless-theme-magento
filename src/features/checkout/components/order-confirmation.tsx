"use client";

import { CircleCheckIcon } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { routes } from "@/lib/routes";

/** Reads `?order=` (client-side, inside a Suspense boundary). */
export function OrderConfirmation() {
  const t = useTranslations("checkout.success");
  const orderNumber = useSearchParams().get("order") ?? "";

  return (
    <section className="mx-auto flex max-w-lg flex-col items-center gap-4 py-16 text-center">
      <CircleCheckIcon aria-hidden className="size-14 text-success" strokeWidth={1.5} />
      <h1 className="text-2xl font-semibold tracking-tight">{t("title")}</h1>
      {orderNumber && <p className="text-muted-foreground">{t("body", { number: orderNumber })}</p>}
      <Button asChild size="lg" className="mt-2">
        <Link href={routes.home()}>{t("continue")}</Link>
      </Button>
    </section>
  );
}
