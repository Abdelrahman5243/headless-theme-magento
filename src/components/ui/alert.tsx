import type { ReactNode } from "react"
import { CircleAlertIcon, CircleCheckIcon, InfoIcon } from "lucide-react"
import { cn } from "cn"

const TONES = {
  error: { className: "border-destructive/25 bg-danger-surface text-destructive", Icon: CircleAlertIcon },
  success: { className: "border-success/25 bg-success-surface text-success", Icon: CircleCheckIcon },
  info: { className: "border-border bg-muted text-foreground", Icon: InfoIcon },
} as const

/** Atom. Errors are announced immediately (role=alert), others politely. */
export function Alert({
  tone = "info",
  children,
  className,
}: {
  tone?: keyof typeof TONES
  children: ReactNode
  className?: string
}) {
  const { className: toneClass, Icon } = TONES[tone]
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn("flex items-start gap-2 rounded-md border px-3 py-2.5 text-sm", toneClass, className)}
    >
      <Icon aria-hidden className="mt-0.5 size-4 shrink-0" />
      <div>{children}</div>
    </div>
  )
}
