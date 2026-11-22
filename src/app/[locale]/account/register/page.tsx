import { getTranslations } from "next-intl/server";
import { RegisterForm } from "@/features/customer";
import { getPasswordRules } from "@/features/customer/services/password-rules";
import { privatePageMetadata } from "@/i18n/metadata";
import { enterLocale } from "@/i18n/server";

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
    <main className="mx-auto w-full max-w-5xl px-4 pb-16">
      <h1 className="py-4 text-2xl font-semibold">{t("register")}</h1>
      <RegisterForm rules={rules} />
    </main>
  );
}
