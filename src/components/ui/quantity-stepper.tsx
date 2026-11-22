import { MinusIcon, PlusIcon } from "lucide-react"
import { cn } from "cn"

type Props = {
  value: number
  onChange: (value: number) => void
  min?: number
  disabled?: boolean
  /** Translated labels (atoms carry no text of their own). */
  labels: { decrease: string; increase: string; quantity: string }
  className?: string
}

/** Atom: − value + control with accessible labels; 44px touch targets on mobile. */
export function QuantityStepper({ value, onChange, min = 1, disabled, labels, className }: Props) {
  return (
    <div
      role="group"
      aria-label={labels.quantity}
      className={cn("inline-flex h-10 items-center rounded-md border border-input", className)}
    >
      <button
        type="button"
        aria-label={labels.decrease}
        disabled={disabled || value <= min}
        onClick={() => onChange(value - 1)}
        className="flex h-full w-10 items-center justify-center rounded-s-md hover:bg-muted disabled:opacity-40"
      >
        <MinusIcon aria-hidden className="size-4" />
      </button>
      <output aria-live="polite" className="min-w-8 text-center text-sm tabular-nums">
        {value}
      </output>
      <button
        type="button"
        aria-label={labels.increase}
        disabled={disabled}
        onClick={() => onChange(value + 1)}
        className="flex h-full w-10 items-center justify-center rounded-e-md hover:bg-muted disabled:opacity-40"
      >
        <PlusIcon aria-hidden className="size-4" />
      </button>
    </div>
  )
}
