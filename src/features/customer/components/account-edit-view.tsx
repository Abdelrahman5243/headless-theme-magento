"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingState } from "@/components/shared/loading-state";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { Link } from "@/i18n/navigation";
import type { MessageKey } from "@/i18n/types";
import { MAGENTO_ERROR_CATEGORY } from "@/lib/errors";
import { errorMessageKey } from "@/lib/errors/messages";
import { routes } from "@/lib/routes";
import {
  useChangePassword,
  useCustomerAccount,
  useSignInRedirect,
  useUpdateCustomerName,
} from "../hooks/use-customer";
import type { PasswordRules } from "../types";
import {
  validateChangePassword,
  validateName,
  type ChangePasswordValues,
  type FieldErrors,
  type NameValues,
} from "../validation";

type Feedback = { tone: "success" | "error"; message: MessageKey } | null;

function hasCategory(error: unknown, category: string) {
  const errors = (error as { errors?: { extensions?: { category?: string } }[] })?.errors;
  return Array.isArray(errors) && errors.some((e) => e.extensions?.category === category);
}

function NameForm({ initial }: { initial: NameValues }) {
  const t = useTranslations();
  const { updateName, loading } = useUpdateCustomerName();
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<FieldErrors<keyof NameValues>>({});
  const [feedback, setFeedback] = useState<Feedback>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    const found = validateName(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    try {
      await updateName(values.firstname.trim(), values.lastname.trim());
      setFeedback({ tone: "success", message: "customer.nameSaved" });
    } catch (error) {
      setFeedback({ tone: "error", message: errorMessageKey(error) });
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex max-w-md flex-col gap-4">
      <h2 className="text-lg font-semibold">{t("customer.editName")}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {(["firstname", "lastname"] as const).map((name) => (
          <TextField
            key={name}
            name={name}
            label={t(`customer.${name}`)}
            value={values[name]}
            error={errors[name] ? t(errors[name]) : undefined}
            onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
          />
        ))}
      </div>
      {feedback && <Alert tone={feedback.tone}>{t(feedback.message)}</Alert>}
      <div>
        <Button type="submit" loading={loading} loadingLabel={t("common.loading")}>
          {t("customer.saveName")}
        </Button>
      </div>
    </form>
  );
}

function ChangePasswordForm({ rules }: { rules: PasswordRules }) {
  const t = useTranslations();
  const { changePassword, loading } = useChangePassword();
  const empty = { currentPassword: "", newPassword: "" };
  const [values, setValues] = useState<ChangePasswordValues>(empty);
  const [errors, setErrors] = useState<FieldErrors<keyof ChangePasswordValues>>({});
  const [feedback, setFeedback] = useState<Feedback>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    const found = validateChangePassword(values, rules);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    try {
      await changePassword(values.currentPassword, values.newPassword);
      setValues(empty);
      setFeedback({ tone: "success", message: "customer.passwordChanged" });
    } catch (error) {
      setFeedback({
        tone: "error",
        message: hasCategory(error, MAGENTO_ERROR_CATEGORY.authentication)
          ? "customer.errors.wrongCurrentPassword"
          : errorMessageKey(error),
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex max-w-md flex-col gap-4">
      <h2 className="text-lg font-semibold">{t("customer.changePassword")}</h2>
      <TextField
        name="currentPassword"
        label={t("customer.currentPassword")}
        type="password"
        autoComplete="current-password"
        value={values.currentPassword}
        error={errors.currentPassword ? t(errors.currentPassword) : undefined}
        onChange={(e) => setValues((v) => ({ ...v, currentPassword: e.target.value }))}
      />
      <TextField
        name="newPassword"
        label={t("customer.newPassword")}
        type="password"
        autoComplete="new-password"
        value={values.newPassword}
        error={errors.newPassword ? t(errors.newPassword) : undefined}
        onChange={(e) => setValues((v) => ({ ...v, newPassword: e.target.value }))}
      />
      <p className="text-sm text-muted">
        {t("customer.passwordHint", { min: rules.minLength, count: rules.requiredClasses })}
      </p>
      {feedback && <Alert tone={feedback.tone}>{t(feedback.message)}</Alert>}
      <div>
        <Button type="submit" loading={loading} loadingLabel={t("common.loading")}>
          {t("customer.savePassword")}
        </Button>
      </div>
    </form>
  );
}

export function AccountEditView({ rules }: { rules: PasswordRules }) {
  const t = useTranslations("customer");
  const { customer, loading, error, refetch } = useCustomerAccount();
  const redirecting = useSignInRedirect(!loading && !error && !customer);

  if (loading || redirecting) return <LoadingState />;
  if (error || !customer) return <ErrorState error={error} onRetry={() => refetch()} />;

  return (
    <div className="flex flex-col gap-10">
      <NameForm initial={{ firstname: customer.firstname ?? "", lastname: customer.lastname ?? "" }} />
      <ChangePasswordForm rules={rules} />
      <Link href={routes.account()} className="underline">
        {t("backToAccount")}
      </Link>
    </div>
  );
}
