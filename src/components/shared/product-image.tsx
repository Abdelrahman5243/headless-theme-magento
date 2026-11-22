import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { cn } from "cn";

type Props = {
  src: string | null | undefined;
  alt: string;
  /** `sizes` for responsive loading; default fits a 2/3/4-column grid. */
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/**
 * The one product image: square, contained on a quiet surface so mixed
 * catalog photos (white backgrounds, cut-outs) read as one grid.
 * `mix-blend-multiply` drops white photo backgrounds into the surface.
 */
export function ProductImage({
  src,
  alt,
  sizes = "(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 45vw",
  priority = false,
  className,
}: Props) {
  return (
    <div className={cn("relative aspect-square overflow-hidden rounded-md bg-media", className)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-contain p-4 mix-blend-multiply"
        />
      ) : (
        <div className="flex size-full items-center justify-center text-muted-foreground/50">
          <ImageIcon aria-hidden className="size-10" />
        </div>
      )}
    </div>
  );
}
