import { LoadingState } from "@/components/shared/loading-state";

/**
 * Category pages already use a soft 404, so streaming a loading UI costs
 * nothing. Do NOT add loading.tsx above product pages: it would start the
 * stream early and turn their real 404 into a soft 404.
 */
export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4">
      <LoadingState />
    </main>
  );
}
