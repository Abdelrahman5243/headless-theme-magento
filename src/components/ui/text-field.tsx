import type { InputHTMLAttributes } from "react"
import { cn } from "cn"
import { Input } from "./input"
import { Label } from "./label"

type Props = InputHTMLAttributes<HTMLInputElement> & {
  name: string
  label: string
  /** Translated error message. */
  error?: string
  /** Extra help below the field (translated). */
  hint?: string
}

/** Atom: label + shadcn input + hint/error, wired for screen readers. */
export function TextField({ name, label, error, hint, id, className, ...props }: Props) {
  const inputId = id ?? `field-${name}`
  const describedBy = [hint && `${inputId}-hint`, error && `${inputId}-error`].filter(Boolean).join(" ")
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={inputId}>{label}</Label>
      <Input
        id={inputId}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        className={cn("h-11", className)}
        {...props}
      />
      {hint && (
        <p id={`${inputId}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${inputId}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
