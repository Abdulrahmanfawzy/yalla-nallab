import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

const variants = {
  contact: "bg-ink text-background hover:bg-ink-soft",
  cancel: "bg-red-700 text-ink hover:bg-red-700/80",
  confirm: "bg-brand-deep text-ink hover:bg-brand-deep/80",
}

type BookingActionButtonProps = ComponentProps<"button"> & {
  variant: keyof typeof variants
}

export function BookingActionButton({
  variant,
  className,
  ...props
}: BookingActionButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "h-7 rounded-lg px-3 text-xs font-medium whitespace-nowrap transition-colors",
        variants[variant],
        className,
      )}
      {...props}
    />
  )
}