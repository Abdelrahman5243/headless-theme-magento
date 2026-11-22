import type { InputHTMLAttributes, ReactNode } from "react";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: ReactNode;
  /** Extra content shown at the end of the row (e.g. a price). */
  aside?: ReactNode;
};

/** Atom: one radio choice with a clickable label. */
export function RadioOption({ label, aside, className = "", ...props }: Props) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-3 rounded border border-border px-3 py-2 has-checked:border-primary ${className}`}
    >
      <input type="radio" {...props} />
      <span className="flex-1">{label}</span>
      {aside}
    </label>
  );
}
