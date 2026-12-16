import {
  ALL_CITIES,
  DEFAULT_FILTERS,
  bookingsOptions,
  dateOptions,
  levelLabels,
  statusLabels,
} from "../config/filter-options"
import type {
  AppliedChip,
  BookingsRange,
  FilterKey,
  User,
  UsersFilters,
} from "../types"
import { formatRegistrationDate } from "./format"

const MS_PER_DAY = 86_400_000

function daysSince(isoDate: string, now: Date) {
  const today = Date.parse(now.toISOString().slice(0, 10))
  return Math.round((today - Date.parse(isoDate)) / MS_PER_DAY)
}

function matchesDate(user: User, filters: UsersFilters, now: Date) {
  switch (filters.date) {
    case "today":
      return daysSince(user.registeredAt, now) === 0
    case "last-7-days":
      return daysSince(user.registeredAt, now) <= 7
    case "last-30-days":
      return daysSince(user.registeredAt, now) <= 30
    case "custom":
      return (
        (!filters.dateFrom || user.registeredAt >= filters.dateFrom) &&
        (!filters.dateTo || user.registeredAt <= filters.dateTo)
      )
    default:
      return true
  }
}

function matchesBookings(count: number, range: BookingsRange) {
  switch (range) {
    case "up-to-5":
      return count <= 5
    case "6-to-10":
      return count >= 6 && count <= 10
    case "over-10":
      return count > 10
    default:
      return true
  }
}

export function filterUsers(
  users: User[],
  search: string,
  filters: UsersFilters,
  now = new Date(),
) {
  const query = search.trim().toLowerCase()

  return users.filter(
    (user) =>
      (!query ||
        user.name.toLowerCase().includes(query) ||
        user.phone.includes(query)) &&
      (filters.status === "all" || user.status === filters.status) &&
      (filters.level === "all" || user.level === filters.level) &&
      (filters.city === ALL_CITIES || user.city === filters.city) &&
      matchesDate(user, filters, now) &&
      matchesBookings(user.bookingsCount, filters.bookings),
  )
}

export function getCityOptions(users: User[]) {
  const cities = [...new Set(users.map((user) => user.city))].sort((a, b) =>
    a.localeCompare(b, "ar"),
  )

  return [
    { value: ALL_CITIES, label: "جميع المدن" },
    ...cities.map((city) => ({ value: city, label: city })),
  ]
}

function describeDate(filters: UsersFilters) {
  if (filters.date !== "custom") {
    return dateOptions.find((option) => option.value === filters.date)?.label ?? ""
  }

  const from = filters.dateFrom ? formatRegistrationDate(filters.dateFrom) : null
  const to = filters.dateTo ? formatRegistrationDate(filters.dateTo) : null

  if (from && to) return `${from} - ${to}`
  if (from) return `من ${from}`
  if (to) return `حتى ${to}`
  return "فترة محددة"
}

export function buildAppliedChips(filters: UsersFilters): AppliedChip[] {
  const chips: AppliedChip[] = []

  if (filters.status !== "all") {
    chips.push({
      key: "status",
      label: `حالة الحساب : ${statusLabels[filters.status]}`,
    })
  }

  if (filters.level !== "all") {
    chips.push({
      key: "level",
      label: `مستوي اللاعب : ${levelLabels[filters.level]}`,
    })
  }

  if (filters.date !== DEFAULT_FILTERS.date) {
    chips.push({ key: "date", label: `تاريخ التسجيل : ${describeDate(filters)}` })
  }

  if (filters.city !== DEFAULT_FILTERS.city) {
    chips.push({ key: "city", label: `المدينة : ${filters.city}` })
  }

  if (filters.bookings !== DEFAULT_FILTERS.bookings) {
    const label = bookingsOptions.find(
      (option) => option.value === filters.bookings,
    )?.label
    chips.push({ key: "bookings", label: `عدد الحجوزات : ${label}` })
  }

  return chips
}

export function resetFilterKey(
  filters: UsersFilters,
  key: FilterKey,
): UsersFilters {
  if (key === "date") {
    return {
      ...filters,
      date: DEFAULT_FILTERS.date,
      dateFrom: DEFAULT_FILTERS.dateFrom,
      dateTo: DEFAULT_FILTERS.dateTo,
    }
  }

  return { ...filters, [key]: DEFAULT_FILTERS[key] }
}

export function getVisiblePages(current: number, total: number) {
  const size = Math.min(5, total)
  const start = Math.min(Math.max(current - 2, 1), total - size + 1)

  return Array.from({ length: size }, (_, index) => start + index)
}
