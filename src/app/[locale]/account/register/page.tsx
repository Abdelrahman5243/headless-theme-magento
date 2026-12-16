import { getTranslations } from "next-intl/server";
import { RegisterForm } from "@/features/customer";
import { getPasswordRules } from "@/features/customer/services/password-rules";
import { privatePageMetadata } from "@/i18n/metadata";
import { enterLocale } from "@/i18n/server";
import { getServerEnv } from "@/lib/config/env";
import { AuthShell } from "@/features/customer/components/auth-shell";

export async function generateMetadata({ params }: PageProps<"/[locale]/account/register">) {
  return privatePageMetadata((await params).locale, "customer.register");
}

/** Password rules come from Magento and are rendered into the form. */
export default async function RegisterPage({ params }: PageProps<"/[locale]/account/register">) {
  const { locale } = await params;
  await enterLocale(locale);
  const [t, rules] = await Promise.all([
    getTranslations({ locale, namespace: "customer" }),
    getPasswordRules(locale),
  ]);
  return (
    <AuthShell title={t("register")}>
      <RegisterForm rules={rules} withMobile={getServerEnv().MAGENTO_CUSTOMER_MOBILE} />
    </AuthShell>
  );
}
