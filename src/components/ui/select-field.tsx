import type { SelectHTMLAttributes } from "react"
import { ChevronDownIcon } from "lucide-react"
import { cn } from "cn"
import { Label } from "./label"

type Option = { value: string; label: string }

type Props = SelectHTMLAttributes<HTMLSelectElement> & {
  name: string
  label: string
  options: Option[]
  /** Translated text for the empty first option. */
  placeholder?: string
  error?: string
}

/**
 * Atom: label + native select styled like the shadcn input. Native on purpose:
 * best on mobile (system picker), no JS, long lists (regions) stay fast.
 */
export function SelectField({ name, label, options, placeholder, error, id, className, ...props }: Props) {
  const selectId = id ?? `field-${name}`
  const errorId = `${selectId}-error`
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={selectId}>{label}</Label>
      <div className="relative">
        <select
          id={selectId}
          name={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "h-11 w-full appearance-none rounded-md border border-input bg-background ps-3 pe-9 text-sm shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 aria-invalid:border-destructive",
            className,
          )}
          {...props}
        >
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon aria-hidden className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      </div>
      {error && (
        <p id={errorId} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
