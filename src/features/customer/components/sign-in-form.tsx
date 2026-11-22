"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { Link } from "@/i18n/navigation";
import { routes } from "@/lib/routes";
import { signIn } from "../actions";
import { useAuthAction } from "../hooks/use-customer";
import { validateSignIn, type FieldErrors, type SignInValues } from "../validation";

export function SignInForm() {
  const t = useTranslations();
  const { run, pending, result } = useAuthAction(signIn, routes.account());
  const [values, setValues] = useState<SignInValues>({ email: "", password: "" });
  const [errors, setErrors] = useState<FieldErrors<keyof SignInValues>>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateSignIn(values);
    setErrors(found);
    if (Object.keys(found).length === 0) await run(values);
  }

  const field = (name: keyof SignInValues) => ({
    name,
    value: values[name],
    error: errors[name] ? t(errors[name]) : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      setValues((v) => ({ ...v, [name]: e.target.value })),
  });

  return (
    <form onSubmit={handleSubmit} noValidate className="flex max-w-md flex-col gap-4">
      <TextField {...field("email")} label={t("customer.email")} type="email" autoComplete="email" dir="ltr" />
      <TextField {...field("password")} label={t("customer.password")} type="password" autoComplete="current-password" />
      {result && <Alert tone="error">{t(result.error)}</Alert>}
      <div>
        <Button type="submit" loading={pending} loadingLabel={t("common.loading")}>
          {t("customer.signInButton")}
        </Button>
      </div>
      <Link href={routes.forgotPassword()} className="underline">
        {t("customer.forgotPassword")}
      </Link>
      <Link href={routes.register()} className="underline">
        {t("customer.noAccount")}
      </Link>
    </form>
  );
}
