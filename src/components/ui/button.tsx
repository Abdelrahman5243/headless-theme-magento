import type { ButtonHTMLAttributes } from "react";
import { Spinner } from "./spinner";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
  /** Shows a spinner, disables the button and sets aria-busy. */
  loading?: boolean;
  /** Screen-reader text while loading (translated by the caller). */
  loadingLabel?: string;
};

const VARIANTS = {
  primary: "bg-primary text-primary-foreground",
  secondary: "border border-border",
} as const;

/** Atom. No text or i18n of its own; callers pass translated content. */
export function Button({
  variant = "primary",
  loading = false,
  loadingLabel = "",
  disabled,
  className = "",
  children,
  type = "button",
  ...props
}: Props) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`inline-flex items-center gap-2 rounded px-4 py-2 text-sm disabled:opacity-50 ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {loading && <Spinner label={loadingLabel} />}
      {children}
    </button>
  );
}
