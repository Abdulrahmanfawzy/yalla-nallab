import { cn } from "@/lib/utils"

import { statusLabels } from "../config/filter-options"
import type { AccountStatus } from "../types"

const styles: Record<AccountStatus, string> = {
  active: "bg-brand/25",
  pending: "bg-amber-500/40",
  cancelled: "bg-danger/40",
}

export function AccountStatusBadge({ status }: { status: AccountStatus }) {
  return (
    <span
      className={cn(
        "inline-flex h-7.25 min-w-25 items-center justify-center rounded-xl px-4 text-xs font-medium  text-ink",
        styles[status],
      )}
    >
      {statusLabels[status]}
    </span>
  )
}
