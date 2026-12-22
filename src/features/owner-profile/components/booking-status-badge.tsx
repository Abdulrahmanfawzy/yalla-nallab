import { cn } from "@/lib/utils"

import { statusLabels } from "../config/booking-labels"
import type { BookingStatus } from "../types"

const styles: Record<BookingStatus, string> = {
  confirmed: "bg-brand/20",
  pending: "bg-amber-500/30",
  cancelled: "bg-danger/20",
}

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  return (
    <span
      className={cn(
        "inline-flex h-7 min-w-18 items-center justify-center rounded-xl px-3 text-xs font-medium whitespace-nowrap text-ink",
        styles[status],
      )}
    >
      {statusLabels[status]}
    </span>
  )
}