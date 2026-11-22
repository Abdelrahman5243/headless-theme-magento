import { OrderDetailsView } from "@/features/customer";
import { privatePageMetadata } from "@/i18n/metadata";
import { enterLocale } from "@/i18n/server";

type Props = PageProps<"/[locale]/account/orders/[number]">;

/** Cache Components needs one param; the shell is generic, data is private. */
export function generateStaticParams() {
  return [{ number: "__order__" }];
}

export async function generateMetadata({ params }: Props) {
  return privatePageMetadata((await params).locale, "customer.orders");
}

export default async function OrderPage({ params }: Props) {
  const { locale, number } = await params;
  await enterLocale(locale);
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <OrderDetailsView number={decodeURIComponent(number)} />
    </main>
  );
}
