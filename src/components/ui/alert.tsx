import type { ReactNode } from "react";

const TONES = {
  error: "border-danger bg-danger-surface text-danger",
  success: "border-success bg-success-surface text-success",
  info: "border-border",
} as const;

/** Atom. Errors are announced immediately (role=alert), others politely. */
export function Alert({
  tone = "info",
  children,
}: {
  tone?: keyof typeof TONES;
  children: ReactNode;
}) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`rounded border-s-4 px-3 py-2 text-sm ${TONES[tone]}`}
    >
      {children}
    </div>
  );
}
