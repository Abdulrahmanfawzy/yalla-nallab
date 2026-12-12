import { cn } from "@/lib/utils"

import type { BookingStatus } from "../types"

const statuses: Record<BookingStatus, { label: string; className: string }> = {
  completed: { label: "مكتمل", className: "bg-brand/20" },
  pending: { label: "قيد الانتظار", className: "bg-amber-600/45" },
  cancelled: { label: "ملغي", className: "bg-danger/45" },
}

export function StatusBadge({ status }: { status: BookingStatus }) {
  const { label, className } = statuses[status]

  return (
    <span
      className={cn(
        "inline-flex h-8 min-w-22 items-center justify-center rounded-xl px-4 text-xs font-medium whitespace-nowrap text-ink",
        className,
      )}
    >
      {label}
    </span>
  )
}
