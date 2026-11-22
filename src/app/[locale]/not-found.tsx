import { ErrorState } from "@/components/shared/error-state";

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4">
      <ErrorState
        title="errors.notFoundTitle"
        message="errors.notFoundBody"
        showHomeLink
      />
    </main>
  );
}
