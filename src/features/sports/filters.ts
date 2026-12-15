import type { Sport } from "./types"

type Option = { value: string; label: string }

export const venuesOptions: Option[] = [
  { value: "0-100", label: "حتى 100 ملعب" },
  { value: "100-1000", label: "من 100 إلى 1000 ملعب" },
  { value: "1000-", label: "أكثر من 1000 ملعب" },
]

export const kindOptions: Option[] = [
  { value: "team", label: "رياضة جماعية" },
  { value: "individual", label: "رياضة فردية" },
]

// PLACEHOLDER: بدّل الشرائح دي بالقيم الحقيقية من التصميم
export const bookingsOptions: Option[] = [
  { value: "0-100", label: "حتى 100 حجز" },
  { value: "100-500", label: "من 100 إلى 500 حجز" },
  { value: "500-", label: "أكثر من 500 حجز" },
]

export type RawParams = {
  q?: string
  venues?: string
  kind?: string
  bookings?: string
}

export type Filters = {
  minVenues?: number
  maxVenues?: number
  kind?: "team" | "individual"
  minBookings?: number
  maxBookings?: number
}

function range(options: Option[], v?: string) {
  if (!v || !options.some((o) => o.value === v)) return {}
  const [min, max] = v.split("-")
  return {
    min: min ? Number(min) : undefined,
    max: max ? Number(max) : undefined,
  }
}

export function parseFilters(p: RawParams): Filters {
  const v = range(venuesOptions, p.venues)
  const b = range(bookingsOptions, p.bookings)
  return {
    minVenues: v.min,
    maxVenues: v.max,
    kind: kindOptions.some((o) => o.value === p.kind)
      ? (p.kind as Filters["kind"])
      : undefined,
    minBookings: b.min,
    maxBookings: b.max,
  }
}

export function applyFilters(list: Sport[], q: string, f: Filters) {
  return list.filter((s) => {
    if (q && !s.name.includes(q)) return false
    if (f.kind && s.kind !== f.kind) return false
    if (f.minVenues !== undefined && s.venuesCount < f.minVenues) return false
    if (f.maxVenues !== undefined && s.venuesCount > f.maxVenues) return false
    if (f.minBookings !== undefined && s.bookingsCount < f.minBookings)
      return false
    if (f.maxBookings !== undefined && s.bookingsCount > f.maxBookings)
      return false
    return true
  })
}