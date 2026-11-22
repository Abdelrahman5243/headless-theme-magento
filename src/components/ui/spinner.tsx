import { Loader2Icon } from "lucide-react"
import { cn } from "cn"

/** Atom. `label` is announced to screen readers; pass a translated string. */
export function Spinner({ label, className }: { label: string; className?: string }) {
  return (
    <span role="status" className={cn("inline-flex items-center", className)}>
      <Loader2Icon aria-hidden className="size-4 animate-spin" />
      <span className="sr-only">{label}</span>
    </span>
  )
}
