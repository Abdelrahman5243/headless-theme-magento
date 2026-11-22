"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { routes } from "@/lib/routes";
import { signOut } from "../actions";
import { useAuthAction } from "../hooks/use-customer";

export function SignOutButton() {
  const t = useTranslations();
  const { run, pending } = useAuthAction(
    async (locale: string) => {
      await signOut(locale);
      return { ok: true as const };
    },
    routes.home(),
  );
  return (
    <Button variant="secondary" onClick={() => run(undefined)} loading={pending} loadingLabel={t("common.loading")}>
      {t("customer.signOut")}
    </Button>
  );
}
