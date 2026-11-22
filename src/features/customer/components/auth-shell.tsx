import type { ReactNode } from "react";

/** Centered, narrow frame for sign-in, register and password pages. */
export function AuthShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="container-page flex justify-center py-12 sm:py-16">
      <div className="flex w-full max-w-md flex-col gap-6">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {children}
      </div>
    </main>
  );
}
