import { getTranslations } from "next-intl/server";
import { ForgotPasswordForm } from "@/features/customer";
import { privatePageMetadata } from "@/i18n/metadata";
import { enterLocale } from "@/i18n/server";

type Props = PageProps<"/[locale]/account/forgot-password">;

export async function generateMetadata({ params }: Props) {
  return privatePageMetadata((await params).locale, "customer.forgotTitle");
}

export default async function ForgotPasswordPage({ params }: Props) {
  const { locale } = await params;
  await enterLocale(locale);
  const t = await getTranslations({ locale, namespace: "customer" });
  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-16">
      <h1 className="py-4 text-2xl font-semibold">{t("forgotTitle")}</h1>
      <ForgotPasswordForm />
    </main>
  );
}
