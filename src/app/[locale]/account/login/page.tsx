import { getTranslations } from "next-intl/server";
import { SignInForm } from "@/features/customer";
import { privatePageMetadata } from "@/i18n/metadata";
import { enterLocale } from "@/i18n/server";
import { AuthShell } from "@/features/customer/components/auth-shell";

export async function generateMetadata({ params }: PageProps<"/[locale]/account/login">) {
  return privatePageMetadata((await params).locale, "customer.signIn");
}

export default async function SignInPage({ params }: PageProps<"/[locale]/account/login">) {
  const { locale } = await params;
  await enterLocale(locale);
  const t = await getTranslations({ locale, namespace: "customer" });
  return (
    <AuthShell title={t("signIn")}>
      <SignInForm />
    </AuthShell>
  );
}
