"use client"

import * as React from "react"
import { cn } from "cn"

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(
        "text-label-md text-ink select-none lg:text-label-lg",
        className
      )}
      {...props}
    />
  )
}

export { Label }
