import { getTranslations } from "next-intl/server";
import { SignInForm } from "@/features/customer";
import { privatePageMetadata } from "@/i18n/metadata";
import { enterLocale } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/account/login">) {
  return privatePageMetadata((await params).locale, "customer.signIn");
}

export default async function SignInPage({ params }: PageProps<"/[locale]/account/login">) {
  const { locale } = await params;
  await enterLocale(locale);
  const t = await getTranslations({ locale, namespace: "customer" });
  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-16">
      <h1 className="py-4 text-2xl font-semibold">{t("signIn")}</h1>
      <SignInForm />
    </main>
  );
}
