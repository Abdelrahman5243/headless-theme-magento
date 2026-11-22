import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { LoadingState } from "@/components/shared/loading-state";
import { ResetPasswordForm } from "@/features/customer";
import { getPasswordRules } from "@/features/customer/services/password-rules";
import { privatePageMetadata } from "@/i18n/metadata";
import { enterLocale } from "@/i18n/server";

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
    <main className="mx-auto w-full max-w-5xl px-4 pb-16">
      <h1 className="py-4 text-2xl font-semibold">{t("resetTitle")}</h1>
      <Suspense fallback={<LoadingState />}>
        <ResetPasswordForm rules={rules} />
      </Suspense>
    </main>
  );
}
