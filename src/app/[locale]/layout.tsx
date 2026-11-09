import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Geist, Noto_Sans_Arabic } from "next/font/google";
import { Header } from "@/components/layout/header";
import { getServerEnv } from "@/lib/config/env";
import { AppApolloProvider } from "@/lib/graphql/client/apollo-provider";
import { getStoreConfig, isLocale, LOCALES } from "@/lib/config/store";
import "../globals.css";

const geist = Geist({ variable: "--font-latin", subsets: ["latin"] });
const notoArabic = Noto_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
});

export function generateMetadata(): Metadata {
  return {
    metadataBase: new URL(getServerEnv().SITE_URL),
    title: "Your Store",
  };
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const { direction } = getStoreConfig(locale);

  return (
    <html
      lang={locale}
      dir={direction}
      className={`${geist.variable} ${notoArabic.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <AppApolloProvider locale={locale}>
          <Header locale={locale} />
          {children}
        </AppApolloProvider>
      </body>
    </html>
  );
}
