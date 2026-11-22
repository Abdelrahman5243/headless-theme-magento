import type { ReactNode } from "react";
import { CheckIcon } from "lucide-react";
import { cn } from "cn";

/**
 * One checkout step. Numbers carry real information here (the order of the
 * flow); a completed step shows a check.
 */
export function CheckoutStep({
  number,
  title,
  done = false,
  children,
}: {
  number: number;
  title: string;
  done?: boolean;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={`checkout-step-${number}`} className="flex flex-col gap-5 border-b pb-8 last:border-b-0">
      <h2 id={`checkout-step-${number}`} className="flex items-center gap-3 text-lg font-semibold">
        <span
          aria-hidden
          className={cn(
            "flex size-7 items-center justify-center rounded-full text-sm tabular-nums",
            done ? "bg-success text-white" : "bg-primary text-primary-foreground",
          )}
        >
          {done ? <CheckIcon className="size-4" /> : number}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}
