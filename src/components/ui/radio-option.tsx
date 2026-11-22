import type { InputHTMLAttributes, ReactNode } from "react"
import { cn } from "cn"

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: ReactNode
  /** Extra content at the end of the row (e.g. a price). */
  aside?: ReactNode
}

/** Atom: one radio choice as a selectable row; the whole row is the target. */
export function RadioOption({ label, aside, className, ...props }: Props) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-center gap-3 rounded-md border border-input bg-background px-4 py-3 text-sm transition-colors hover:bg-muted/60 has-checked:border-primary has-checked:bg-muted/60 has-disabled:cursor-not-allowed has-disabled:opacity-60",
        className,
      )}
    >
      <input type="radio" className="size-4 shrink-0 accent-primary" {...props} />
      <span className="flex-1">{label}</span>
      {aside}
    </label>
  )
}
