import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
  "h-14 w-full min-w-0 rounded-lg border border-input bg-input px-4 py-1 text-base text-brand-bright transition-colors outline-none placeholder:text-ink-muted focus-visible:border-line-brand disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm",
  className
)}
      {...props}
    />
  )
}

export { Input }
