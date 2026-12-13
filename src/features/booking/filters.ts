import {
  bookingStatusLabels,
  paymentMethodLabels,
  type Booking,
  type BookingStatus,
  type PaymentMethod,
  type Sport,
  sportOptions,
} from "./types"

type Option = { value: string; label: string }


export const statusOptions: Option[] = Object.entries(
  bookingStatusLabels
).map(([value, label]) => ({ value, label }))

export const sportFilterOptions: Option[] = sportOptions.map((s) => ({
  value: s,
  label: s,
}))

export const paymentOptions: Option[] = Object.entries(
  paymentMethodLabels
).map(([value, label]) => ({ value, label }))


export const dateOptions: Option[] = [
  { value: "7d", label: "آخر 7 أيام" },
  { value: "30d", label: "آخر 30 يوم" },
  { value: "90d", label: "آخر 3 شهور" },
  { value: "year", label: "هذه السنة" },
]


export const amountOptions: Option[] = [
  { value: "0-150", label: "حتى 150 ج.م" },
  { value: "150-300", label: "من 150 إلى 300 ج.م" },
  { value: "300-", label: "أكثر من 300 ج.م" },
]

// ---------- الـ params ----------
export type RawParams = {
  q?: string
  status?: string
  sport?: string
  date?: string
  amount?: string
  payment?: string
  page?: string
  size?: string
}

export type Filters = {
  status?: BookingStatus
  sport?: Sport
  date?: string
  minAmount?: number
  maxAmount?: number
  payment?: PaymentMethod
}

const has = (options: Option[], v?: string) =>
  !!v && options.some((o) => o.value === v)

export function parseFilters(p: RawParams): Filters {
  let minAmount: number | undefined
  let maxAmount: number | undefined
  if (has(amountOptions, p.amount)) {
    const [min, max] = p.amount!.split("-")
    minAmount = min ? Number(min) : undefined
    maxAmount = max ? Number(max) : undefined
  }

  return {
    status: has(statusOptions, p.status)
      ? (p.status as BookingStatus)
      : undefined,
    sport: has(sportFilterOptions, p.sport) ? (p.sport as Sport) : undefined,
    date: has(dateOptions, p.date) ? p.date : undefined,
    minAmount,
    maxAmount,
    payment: has(paymentOptions, p.payment)
      ? (p.payment as PaymentMethod)
      : undefined,
  }
}

const DAY = 86_400_000

function inDateRange(iso: string, range: string) {
  const time = new Date(iso).getTime()
  const now = Date.now()
  if (range === "year") {
    return new Date(iso).getFullYear() === new Date().getFullYear()
  }
  const days = range === "7d" ? 7 : range === "30d" ? 30 : 90
  return time >= now - days * DAY
}

export function applyFilters(list: Booking[], q: string, f: Filters) {
  const query = q.toLowerCase()
  return list.filter((b) => {
    if (
      query &&
      !b.code.toLowerCase().includes(query) &&
      !b.userName.includes(q) &&
      !b.venueName.includes(q)
    )
      return false
    if (f.status && b.status !== f.status) return false
    if (f.sport && b.sport !== f.sport) return false
    if (f.payment && b.paymentMethod !== f.payment) return false
    if (f.date && !inDateRange(b.startAt, f.date)) return false
    if (f.minAmount !== undefined && b.amount < f.minAmount) return false
    if (f.maxAmount !== undefined && b.amount > f.maxAmount) return false
    return true
  })
}

export const pageSizeOptions = [5, 10, 20]

export function paginate<T>(list: T[], page?: string, size?: string) {
  const pageSize = pageSizeOptions.includes(Number(size)) ? Number(size) : 5
  const totalPages = Math.max(1, Math.ceil(list.length / pageSize))
  const current = Math.min(Math.max(1, Number(page) || 1), totalPages)
  const start = (current - 1) * pageSize
  return {
    items: list.slice(start, start + pageSize),
    total: list.length,
    page: current,
    pageSize,
    totalPages,
    from: list.length === 0 ? 0 : start + 1,
    to: Math.min(start + pageSize, list.length),
  }
}