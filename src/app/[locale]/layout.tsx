import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { Geist, Noto_Sans_Arabic } from "next/font/google";
import { Header } from "@/components/layout/header";
import { enterLocale, findLocaleStore, getRoutedStores } from "@/i18n/server";
import { getServerEnv } from "@/lib/config/env";
import { AppApolloProvider } from "@/lib/graphql/client/apollo-provider";
import { StoreProvider } from "@/lib/store/client";
import { getStoreBranding } from "@/lib/store/server";
import "../globals.css";

const geist = Geist({ variable: "--font-latin", subsets: ["latin"] });
const notoArabic = Noto_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
});

/** Title parts come from Magento's per-Store View design configuration. */
export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const base = { metadataBase: new URL(getServerEnv().SITE_URL) };
  if (!(await findLocaleStore(locale))) return base;

  const { defaultTitle, titlePrefix, titleSuffix } =
    await getStoreBranding(locale);
  const wrap = (title: string) =>
    [titlePrefix, title, titleSuffix].filter(Boolean).join(" ");
  return { ...base, title: { default: wrap(defaultTitle), template: wrap("%s") } };
}

/** One prerendered tree per routable Store View. */
export async function generateStaticParams() {
  return (await getRoutedStores()).map(({ locale }) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  const store = await enterLocale(locale);
  const [stores, messages] = await Promise.all([
    getRoutedStores(),
    getMessages({ locale }),
  ]);

  return (
    <html
      lang={store.intlLocale}
      dir={store.direction}
      className={`${geist.variable} ${notoArabic.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider
          locale={locale}
          messages={messages}
          timeZone={store.timeZone}
        >
          <StoreProvider store={store} stores={stores}>
            <AppApolloProvider locale={locale}>
              <Header locale={locale} />
              {children}
            </AppApolloProvider>
          </StoreProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
