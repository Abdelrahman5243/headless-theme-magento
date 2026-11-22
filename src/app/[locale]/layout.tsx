import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { Geist, Noto_Sans_Arabic } from "next/font/google";
import { DirectionProvider } from "@/components/layout/direction-provider";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Toaster } from "@/components/ui/sonner";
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
  const [stores, messages, t] = await Promise.all([
    getRoutedStores(),
    getMessages({ locale }),
    getTranslations({ locale, namespace: "nav" }),
  ]);

  return (
    <html
      lang={store.intlLocale}
      dir={store.direction}
      className={`${geist.variable} ${notoArabic.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:shadow-md"
        >
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider
          locale={locale}
          messages={messages}
          timeZone={store.timeZone}
        >
          <DirectionProvider dir={store.direction}>
            <StoreProvider store={store} stores={stores}>
              <AppApolloProvider locale={locale}>
                <Header store={store} />
                <div id="main" className="flex flex-1 flex-col">
                  {children}
                </div>
                <Footer store={store} />
                <Toaster position={store.direction === "rtl" ? "bottom-left" : "bottom-right"} dir={store.direction} />
              </AppApolloProvider>
            </StoreProvider>
          </DirectionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
