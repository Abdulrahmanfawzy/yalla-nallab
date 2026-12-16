export type AccountStatus = "active" | "pending" | "cancelled"

export type PlayerLevel = "beginner" | "intermediate" | "advanced"

export type DatePreset = "all" | "today" | "last-7-days" | "last-30-days" | "custom"

export type BookingsRange = "all" | "up-to-5" | "6-to-10" | "over-10"

export type User = {
  id: string
  name: string
  city: string
  phone: string
  status: AccountStatus
  level: PlayerLevel
  registeredAt: string
  bookingsCount: number
}

export type UsersFilters = {
  status: AccountStatus | "all"
  level: PlayerLevel | "all"
  date: DatePreset
  dateFrom: string
  dateTo: string
  city: string
  bookings: BookingsRange
}

export type FilterKey = "status" | "level" | "date" | "city" | "bookings"

export type AppliedChip = {
  key: FilterKey
  label: string
}
