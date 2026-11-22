import { ProductGridSkeleton } from "@/components/shared/product-grid-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * Category pages already use a soft 404, so streaming a skeleton costs
 * nothing. Do NOT add loading.tsx above product pages: it would start the
 * stream early and turn their real 404 into a soft 404.
 */
export default function Loading() {
  return (
    <main className="container-page">
      <Skeleton className="mt-6 h-4 w-48" />
      <div className="flex flex-col gap-2 pt-8 pb-6">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-24" />
      </div>
      <ProductGridSkeleton />
    </main>
  );
}
