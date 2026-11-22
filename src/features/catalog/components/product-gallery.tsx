"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { cn } from "cn";
import { ProductImage } from "@/components/shared/product-image";

type GalleryImage = { url: string; label: string };

/** Main image + thumbnails (Magento media_gallery, in admin order). */
export function ProductGallery({ images, name }: { images: GalleryImage[]; name: string }) {
  const t = useTranslations("catalog");
  const [active, setActive] = useState(0);
  const current = images[active];

  return (
    <div className="flex flex-col gap-3">
      <ProductImage
        src={current?.url}
        alt={current?.label || name}
        sizes="(min-width: 1024px) 50vw, 100vw"
        priority
        className="rounded-lg"
      />
      {images.length > 1 && (
        <ul className="flex gap-2 overflow-x-auto pb-1">
          {images.map((image, index) => (
            <li key={image.url} className="shrink-0">
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={t("showImage", { index: index + 1 })}
                aria-current={index === active}
                className={cn(
                  "relative block size-18 overflow-hidden rounded-md border-2 bg-media transition-colors",
                  index === active ? "border-foreground" : "border-transparent hover:border-border",
                )}
              >
                <Image src={image.url} alt="" fill sizes="72px" className="object-contain p-1 mix-blend-multiply" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
