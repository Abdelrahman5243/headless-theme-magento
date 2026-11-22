import { getTranslations } from "next-intl/server";
import { AccountEditView } from "@/features/customer";
import { getPasswordRules } from "@/features/customer/services/password-rules";
import { privatePageMetadata } from "@/i18n/metadata";
import { enterLocale } from "@/i18n/server";

type Props = PageProps<"/[locale]/account/edit">;

export async function generateMetadata({ params }: Props) {
  return privatePageMetadata((await params).locale, "customer.editAccount");
}

export default async function AccountEditPage({ params }: Props) {
  const { locale } = await params;
  await enterLocale(locale);
  const [t, rules] = await Promise.all([
    getTranslations({ locale, namespace: "customer" }),
    getPasswordRules(locale),
  ]);
  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-16">
      <h1 className="py-4 text-2xl font-semibold">{t("editAccount")}</h1>
      <AccountEditView rules={rules} />
    </main>
  );
}
