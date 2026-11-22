import { ErrorState } from "@/components/shared/error-state";

export default function NotFound() {
  return (
    <main className="container-page">
      <ErrorState
        title="errors.notFoundTitle"
        message="errors.notFoundBody"
        showHomeLink
      />
    </main>
  );
}
