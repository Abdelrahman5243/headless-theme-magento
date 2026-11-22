import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { LoadingState } from "@/components/shared/loading-state";
import { ResetPasswordForm } from "@/features/customer";
import { getPasswordRules } from "@/features/customer/services/password-rules";
import { privatePageMetadata } from "@/i18n/metadata";
import { enterLocale } from "@/i18n/server";
import { AuthShell } from "@/features/customer/components/auth-shell";

type Props = PageProps<"/[locale]/account/reset-password">;

export async function generateMetadata({ params }: Props) {
  return privatePageMetadata((await params).locale, "customer.resetTitle");
}

/** Target of the reset email link: /<locale>/account/reset-password?token=… */
export default async function ResetPasswordPage({ params }: Props) {
  const { locale } = await params;
  await enterLocale(locale);
  const [t, rules] = await Promise.all([
    getTranslations({ locale, namespace: "customer" }),
    getPasswordRules(locale),
  ]);
  return (
    <AuthShell title={t("resetTitle")}>
      <Suspense fallback={<LoadingState />}>
        <ResetPasswordForm rules={rules} />
      </Suspense>
    </AuthShell>
  );
}
