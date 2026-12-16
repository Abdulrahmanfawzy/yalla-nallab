import type { SelectOption } from "@/components/ui/select"

import type {
  AccountStatus,
  BookingsRange,
  DatePreset,
  PlayerLevel,
  UsersFilters,
} from "../types"

export const ALL_CITIES = "all"

export const DEFAULT_FILTERS: UsersFilters = {
  status: "all",
  level: "all",
  date: "all",
  dateFrom: "",
  dateTo: "",
  city: ALL_CITIES,
  bookings: "all",
}

export const PAGE_SIZE_OPTIONS = ["5", "7", "9", "11", "13"] as const

export const statusLabels: Record<AccountStatus, string> = {
  active: "نشط",
  pending: "قيد المراجعة",
  cancelled: "ملغي",
}

export const levelLabels: Record<PlayerLevel, string> = {
  beginner: "مبتدئ",
  intermediate: "متوسط",
  advanced: "متقدم",
}

export const statusOptions: readonly SelectOption<UsersFilters["status"]>[] = [
  { value: "all", label: "جميع الحالات" },
  { value: "active", label: statusLabels.active },
  { value: "pending", label: statusLabels.pending },
  { value: "cancelled", label: statusLabels.cancelled },
]

export const levelOptions: readonly SelectOption<UsersFilters["level"]>[] = [
  { value: "all", label: "جميع المستويات" },
  { value: "beginner", label: levelLabels.beginner },
  { value: "intermediate", label: levelLabels.intermediate },
  { value: "advanced", label: levelLabels.advanced },
]

export const dateOptions: readonly SelectOption<DatePreset>[] = [
  { value: "all", label: "جميع التواريخ" },
  { value: "today", label: "اليوم" },
  { value: "last-7-days", label: "من 7 أيام" },
  { value: "last-30-days", label: "من 30 يوما" },
  { value: "custom", label: "تحديد فترة زمنية محددة" },
]

export const bookingsOptions: readonly SelectOption<BookingsRange>[] = [
  { value: "all", label: "جميع الحجوزات" },
  { value: "up-to-5", label: "حتى 5 حجوزات" },
  { value: "6-to-10", label: "من 6 إلى 10 حجوزات" },
  { value: "over-10", label: "أكثر من 10 حجوزات" },
]
