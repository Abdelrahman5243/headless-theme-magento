import { HeartIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { CartDrawer } from "@/features/cart";
import { getCategoryTree } from "@/features/catalog";
import { AccountLink } from "@/features/customer";
import { SearchForm } from "@/features/search";
import { isWishlistEnabled } from "@/features/wishlist/services/wishlist-config";
import { Link } from "@/i18n/navigation";
import type { StoreView } from "@/lib/store";
import { routes } from "@/lib/routes";
import { CategoryMenu } from "./category-menu";
import { LanguageSwitcher } from "./language-switcher";

const iconLink = "flex size-10 items-center justify-center rounded-md hover:bg-muted";

/**
 * Sticky header: menu · wordmark · search · language · account · wishlist · cart.
 * Below it, a scrollable strip of top-level categories (desktop).
 */
export async function Header({ store }: { store: StoreView }) {
  const { locale } = store;
  const [t, categories, wishlistEnabled] = await Promise.all([
    getTranslations({ locale, namespace: "nav" }),
    getCategoryTree(locale),
    isWishlistEnabled(locale),
  ]);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container-page flex h-16 items-center gap-2">
        <CategoryMenu categories={categories} />
        <Link href={routes.home()} className="me-2 truncate text-lg font-semibold tracking-tight">
          {store.storeName}
        </Link>
        <div className="mx-auto hidden w-full max-w-xl md:block">
          <SearchForm locale={locale} />
        </div>
        <div className="ms-auto flex shrink-0 items-center md:ms-0">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <AccountLink />
          {wishlistEnabled && (
            <Link href={routes.wishlist()} aria-label={t("wishlist")} className={`${iconLink} hidden sm:flex`}>
              <HeartIcon aria-hidden className="size-5" />
            </Link>
          )}
          <CartDrawer />
        </div>
      </div>
      <div className="container-page pb-3 md:hidden">
        <SearchForm locale={locale} />
      </div>
      <nav aria-label={t("categories")} className="hidden border-t md:block">
        <ul className="container-page flex gap-6 overflow-x-auto py-2.5 text-sm whitespace-nowrap [scrollbar-width:none]">
          {categories.map((category) => (
            <li key={category.uid}>
              <Link href={routes.category(category.urlPath)} className="text-muted-foreground transition-colors hover:text-foreground">
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
