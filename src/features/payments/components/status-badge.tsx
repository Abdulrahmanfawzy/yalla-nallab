import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { TransactionStatus } from "../types"

const STATUS = {
  success: { label: "ناجح", className: "bg-green-800 text-green-100" },
  pending: { label: "معلقة", className: "bg-amber-700/60 text-amber-100" },
  failed: { label: "فشلت", className: "bg-danger-deep text-red-100" },
} as const

export function StatusBadge({ status }: { status: TransactionStatus }) {
  const { label, className } = STATUS[status]
  return (
    <Badge variant="outline" className={cn("h-7 rounded-full border-0 px-5 text-label-sm", className)}>
      {label}
    </Badge>
  )
}