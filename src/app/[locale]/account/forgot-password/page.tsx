import { getTranslations } from "next-intl/server";
import { ForgotPasswordForm } from "@/features/customer";
import { privatePageMetadata } from "@/i18n/metadata";
import { enterLocale } from "@/i18n/server";
import { AuthShell } from "@/features/customer/components/auth-shell";

type Props = PageProps<"/[locale]/account/forgot-password">;

export async function generateMetadata({ params }: Props) {
  return privatePageMetadata((await params).locale, "customer.forgotTitle");
}

export default async function ForgotPasswordPage({ params }: Props) {
  const { locale } = await params;
  await enterLocale(locale);
  const t = await getTranslations({ locale, namespace: "customer" });
  return (
    <AuthShell title={t("forgotTitle")}>
      <ForgotPasswordForm />
    </AuthShell>
  );
}
