"use client";

import { MenuIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { MenuCategory } from "@/features/catalog";
import { Link } from "@/i18n/navigation";
import { routes } from "@/lib/routes";
import { useStore } from "@/lib/store/client";

/**
 * Full category navigation as a drawer on every screen size: scales to large
 * Magento trees (dozens of top-level categories) where dropdowns would not.
 */
export function CategoryMenu({ categories }: { categories: MenuCategory[] }) {
  const t = useTranslations("nav");
  const tc = useTranslations("common");
  const { direction } = useStore().store;
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label={t("openMenu")}
        className="flex size-10 items-center justify-center rounded-md hover:bg-muted"
      >
        <MenuIcon aria-hidden className="size-5" />
      </SheetTrigger>
      <SheetContent closeLabel={tc("close")} side={direction === "rtl" ? "right" : "left"} className="flex w-full flex-col gap-0 p-0 sm:max-w-sm">
        <SheetHeader className="border-b p-4">
          <SheetTitle>{t("menu")}</SheetTitle>
          <SheetDescription className="sr-only">{t("categories")}</SheetDescription>
        </SheetHeader>
        <nav aria-label={t("categories")} className="min-h-0 flex-1 overflow-y-auto px-4 py-2">
          <Accordion type="single" collapsible>
            {categories.map((category) =>
              category.children.length === 0 ? (
                <Link
                  key={category.uid}
                  href={routes.category(category.urlPath)}
                  onClick={close}
                  className="flex py-3 text-sm font-medium hover:underline"
                >
                  {category.name}
                </Link>
              ) : (
                <AccordionItem key={category.uid} value={category.uid} className="border-b-0">
                  <AccordionTrigger className="py-3 text-sm">{category.name}</AccordionTrigger>
                  <AccordionContent>
                    <ul className="flex flex-col gap-1 ps-3 pb-2">
                      <li>
                        <Link href={routes.category(category.urlPath)} onClick={close} className="block py-1.5 text-sm font-medium hover:underline">
                          {t("allIn", { name: category.name })}
                        </Link>
                      </li>
                      {category.children.map((child) => (
                        <li key={child.uid}>
                          <Link href={routes.category(child.urlPath)} onClick={close} className="block py-1.5 text-sm text-muted-foreground hover:text-foreground">
                            {child.name}
                          </Link>
                          {child.children.length > 0 && (
                            <ul className="ps-3">
                              {child.children.map((grand) => (
                                <li key={grand.uid}>
                                  <Link href={routes.category(grand.urlPath)} onClick={close} className="block py-1 text-xs text-muted-foreground hover:text-foreground">
                                    {grand.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ),
            )}
          </Accordion>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
