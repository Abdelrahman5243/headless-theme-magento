"use client";

import { useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { Link } from "@/i18n/navigation";
import type { MessageKey } from "@/i18n/types";
import { errorMessageKey } from "@/lib/errors/messages";
import { routes } from "@/lib/routes";
import { requestPasswordReset } from "../actions";
import { validateForgot } from "../validation";

export function ForgotPasswordForm() {
  const t = useTranslations();
  const locale = useLocale();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<MessageKey | null>(null);
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateForgot({ email });
    setError(found.email ?? null);
    if (found.email) return;

    setPending(true);
    try {
      const result = await requestPasswordReset(locale, { email });
      if (result.ok) setSent(true);
      else setError(result.error);
    } catch (e) {
      setError(errorMessageKey(e));
    } finally {
      setPending(false);
    }
  }

  if (sent) return <Alert tone="success">{t("customer.resetSent")}</Alert>;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex max-w-md flex-col gap-4">
      <p>{t("customer.forgotIntro")}</p>
      <TextField
        name="email"
        label={t("customer.email")}
        type="email"
        autoComplete="email"
        dir="ltr"
        value={email}
        error={error ? t(error) : undefined}
        onChange={(e) => setEmail(e.target.value)}
      />
      <div>
        <Button type="submit" loading={pending} loadingLabel={t("common.loading")}>
          {t("customer.sendResetLink")}
        </Button>
      </div>
      <Link href={routes.signIn()} className="underline">
        {t("customer.signIn")}
      </Link>
    </form>
  );
}
