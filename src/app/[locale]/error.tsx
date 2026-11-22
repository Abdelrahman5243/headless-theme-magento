"use client";

import { ErrorState } from "@/components/shared/error-state";

/**
 * Server errors arrive sanitized (message hidden, `digest` only), so the
 * message falls back to the generic translation; client errors are classified.
 */
export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <main className="container-page">
      <ErrorState error={error} onRetry={retry} showHomeLink />
    </main>
  );
}
