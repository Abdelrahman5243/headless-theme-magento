"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { Link } from "@/i18n/navigation";
import { routes } from "@/lib/routes";
import { register } from "../actions";
import { useAuthAction } from "../hooks/use-customer";
import type { PasswordRules } from "../types";
import { validateRegister, type FieldErrors, type RegisterValues } from "../validation";

/** `rules` come from Magento's password policy (rendered on the server). */
export function RegisterForm({ rules, withMobile }: { rules: PasswordRules; withMobile: boolean }) {
  const t = useTranslations();
  const { run, pending, result } = useAuthAction(register, routes.account());
  const [values, setValues] = useState<RegisterValues>({
    firstname: "",
    lastname: "",
    mobile: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<FieldErrors<keyof RegisterValues>>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateRegister(values, rules, withMobile);
    setErrors(found);
    if (Object.keys(found).length === 0) await run(values);
  }

  const field = (name: keyof RegisterValues) => ({
    name,
    value: values[name],
    // Server-side field errors (e.g. email already used) show on the field too.
    error: errors[name]
      ? t(errors[name])
      : result?.field === name
        ? t(result.error)
        : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      setValues((v) => ({ ...v, [name]: e.target.value })),
  });

  return (
    <form onSubmit={handleSubmit} noValidate className="flex max-w-md flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField {...field("firstname")} label={t("customer.firstname")} autoComplete="given-name" />
        <TextField {...field("lastname")} label={t("customer.lastname")} autoComplete="family-name" />
      </div>
      {withMobile && (
        <TextField {...field("mobile")} label={t("customer.mobile")} type="tel" autoComplete="tel" dir="ltr" />
      )}
      <TextField {...field("email")} label={t("customer.email")} type="email" autoComplete="email" dir="ltr" />
      <TextField
        {...field("password")}
        label={t("customer.password")}
        type="password"
        autoComplete="new-password"
        aria-describedby="password-hint"
      />
      <p id="password-hint" className="text-sm text-muted">
        {t("customer.passwordHint", { min: rules.minLength, count: rules.requiredClasses })}
      </p>
      {result && !result.field && <Alert tone="error">{t(result.error)}</Alert>}
      <div>
        <Button type="submit" loading={pending} loadingLabel={t("common.loading")}>
          {t("customer.registerButton")}
        </Button>
      </div>
      <Link href={routes.signIn()} className="underline">
        {t("customer.haveAccount")}
      </Link>
    </form>
  );
}
