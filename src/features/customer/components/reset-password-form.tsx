"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { Link } from "@/i18n/navigation";
import { routes } from "@/lib/routes";
import { resetPassword } from "../actions";
import { useAuthAction } from "../hooks/use-customer";
import type { PasswordRules } from "../types";
import { validateReset, type FieldErrors, type ResetValues } from "../validation";

/**
 * Reads `?token=` from the reset link. Magento's email carries the token but
 * not the email, so the customer types their email (required by Magento).
 * Must render inside <Suspense> (useSearchParams).
 */
export function ResetPasswordForm({ rules }: { rules: PasswordRules }) {
  const t = useTranslations();
  const token = useSearchParams().get("token") ?? "";
  const { run, pending, result } = useAuthAction(resetPassword, routes.account());
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<FieldErrors<keyof ResetValues>>({});

  if (!token) {
    return (
      <div className="flex flex-col items-start gap-4">
        <Alert tone="error">{t("customer.resetMissingToken")}</Alert>
        <Link href={routes.forgotPassword()} className="underline">
          {t("customer.forgotPassword")}
        </Link>
      </div>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const all = { ...values, token };
    const found = validateReset(all, rules);
    setErrors(found);
    if (Object.keys(found).length === 0) await run(all);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex max-w-md flex-col gap-4">
      <TextField
        name="email"
        label={t("customer.email")}
        type="email"
        autoComplete="email"
        dir="ltr"
        value={values.email}
        error={errors.email ? t(errors.email) : undefined}
        onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
      />
      <TextField
        name="password"
        label={t("customer.newPassword")}
        type="password"
        autoComplete="new-password"
        value={values.password}
        error={errors.password ? t(errors.password) : undefined}
        onChange={(e) => setValues((v) => ({ ...v, password: e.target.value }))}
      />
      <p className="text-sm text-muted">
        {t("customer.passwordHint", { min: rules.minLength, count: rules.requiredClasses })}
      </p>
      {result && <Alert tone="error">{t(result.error)}</Alert>}
      <div>
        <Button type="submit" loading={pending} loadingLabel={t("common.loading")}>
          {t("customer.resetButton")}
        </Button>
      </div>
    </form>
  );
}
