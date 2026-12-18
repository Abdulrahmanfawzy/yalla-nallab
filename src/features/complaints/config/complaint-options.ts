import type { SelectOption } from "@/components/ui/select"

import type {
  ComplaintCategory,
  ComplaintFilters,
  ComplaintPriority,
  ComplaintStatus,
  PitchRisk,
} from "../types"

export const DEFAULT_FILTERS: ComplaintFilters = {
  search: "",
  status: "all",
  priority: "all",
  category: "all",
}

export const statusLabels: Record<ComplaintStatus, string> = {
  open: "مفتوحة",
  pending: "قيد الانتظار",
  resolved: "مكتمل",
}

export const priorityLabels: Record<ComplaintPriority, string> = {
  high: "عالية",
  medium: "متوسطة",
  low: "منخفضة",
}

export const categoryLabels: Record<ComplaintCategory, string> = {
  payment: "مشاكل في الدفع",
  booking: "مشاكل في الحجز",
  pitch: "مشاكل في الملعب",
  other: "أخرى",
}

export const riskLabels: Record<PitchRisk, string> = {
  warning: "إنذار",
  watch: "متابعة",
  normal: "طبيعي",
}

export const statusOptions: readonly SelectOption<ComplaintFilters["status"]>[] = [
  { value: "all", label: "الكل" },
  { value: "open", label: statusLabels.open },
  { value: "pending", label: statusLabels.pending },
  { value: "resolved", label: statusLabels.resolved },
]

export const priorityOptions: readonly SelectOption<ComplaintFilters["priority"]>[] = [
  { value: "all", label: "الكل" },
  { value: "high", label: priorityLabels.high },
  { value: "medium", label: priorityLabels.medium },
  { value: "low", label: priorityLabels.low },
]

export const categoryOptions: readonly SelectOption<ComplaintFilters["category"]>[] = [
  { value: "all", label: "الكل" },
  { value: "payment", label: categoryLabels.payment },
  { value: "booking", label: categoryLabels.booking },
  { value: "pitch", label: categoryLabels.pitch },
  { value: "other", label: categoryLabels.other },
]
