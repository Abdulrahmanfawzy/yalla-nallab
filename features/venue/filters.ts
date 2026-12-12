import type { Venue } from "./types"

export type Filters = {
  city?: string
  minRating?: number
  minBookings?: number
  maxPrice?: number
}

export const ratingOptions = [
  { value: "4", label: "4 نجوم فأكثر" },
  { value: "3", label: "3 نجوم فأكثر" },
  { value: "2", label: "2 نجوم فأكثر" },
]

export const bookingsOptions = [
  { value: "100", label: "100 حجز فأكثر" },
  { value: "50", label: "50 حجز فأكثر" },
  { value: "10", label: "10 حجوزات فأكثر" },
]


export const priceOptions = [
  { value: "300", label: "حتى 300 جنيه" },
  { value: "500", label: "حتى 500 جنيه" },
  { value: "1000", label: "حتى 1000 جنيه" },
]

export type RawParams = {
  q?: string
  city?: string
  rating?: string
  bookings?: string
  price?: string
  page?: string
  size?: string
}

export function parseFilters(p: RawParams): Filters {
  const num = (v?: string) => (v && !Number.isNaN(Number(v)) ? Number(v) : undefined)
  return {
    city: p.city || undefined,
    minRating: num(p.rating),
    minBookings: num(p.bookings),
    maxPrice: num(p.price),
  }
}

export function applyFilters(list: Venue[], q: string, f: Filters) {
  return list.filter((v) => {
    if (q && !v.name.includes(q)) return false
    if (f.city && v.city !== f.city) return false
    if (f.minRating !== undefined && v.rating < f.minRating) return false
    if (f.minBookings !== undefined && v.bookingsCount < f.minBookings) return false
    if (f.maxPrice !== undefined && v.pricePerHour > f.maxPrice) return false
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