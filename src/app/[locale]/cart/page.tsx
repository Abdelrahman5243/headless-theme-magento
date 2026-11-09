import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CartSummary } from "@/features/cart";
import { isLocale } from "@/lib/config/store";

export const metadata: Metadata = {
  title: "Cart",
  robots: { index: false },
};

/** Static shell; cart contents load in the browser (private data). */
export default async function CartPage({ params }: PageProps<"/[locale]/cart">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <main>
      <h1>Cart</h1>
      <CartSummary locale={locale} />
    </main>
  );
}
