"use client"

import { useState } from "react"

import { cn } from "@/lib/utils"

export function OfferToggle({ defaultChecked, label }: { defaultChecked: boolean; label: string }) {
  const [on, setOn] = useState(defaultChecked)

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      dir="ltr"
      onClick={() => setOn((v) => !v)}
      className={cn(
        "relative h-5 w-9 rounded-full transition-colors",
        on ? "bg-brand" : "bg-surface-4"
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 left-0.5 size-4 rounded-full bg-ink-strong transition-transform",
          on && "translate-x-4"
        )}
      />
    </button>
  )
}