import { notFound } from "next/navigation";
import { getStoreInfo } from "@/features/store";
import { isLocale } from "@/lib/config/store";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const store = await getStoreInfo(locale);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-16">
      <h1 className="text-3xl font-semibold">
        {store?.store_name ?? "Storefront"}
      </h1>
      <p className="mt-2 text-sm opacity-70">
        Locale: {locale} · Store View: {store?.store_code}
      </p>
    </main>
  );
}
