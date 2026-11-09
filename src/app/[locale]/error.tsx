"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-16">
      <h1 className="text-xl font-semibold">Something went wrong</h1>
      <button
        type="button"
        onClick={reset}
        className="mt-4 rounded border px-4 py-2 text-sm"
      >
        Try again
      </button>
    </main>
  );
}
