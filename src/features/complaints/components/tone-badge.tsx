import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

export type BadgeTone = "danger" | "warning" | "success"

const tones: Record<BadgeTone, string> = {
  danger: "bg-danger/20",
  warning: "bg-amber-500/30",
  success: "bg-brand/20",
}

export function ToneBadge({
  tone,
  children,
}: {
  tone: BadgeTone
  children: ReactNode
}) {
  return (
    <span
      className={cn(
        "inline-flex h-9 w-22 items-center justify-center rounded-xl text-xs font-medium whitespace-nowrap text-ink",
        tones[tone],
      )}
    >
      {children}
    </span>
  )
}
