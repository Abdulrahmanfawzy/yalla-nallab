export type OwnerCourt = {
  id: number
  name: string
  sport: string
  sport_format: string
  location: { city: string; governorate: string; address: string }
  image_url: string | null
  price_per_hour: number
  peak_hour: string | null
  peak_hourly_rate: number | null
  currency: string
  duration_minutes: number
  auto_accept_bookings: boolean
  status: string
  is_active: boolean
  created_at: string
}

export type CourtFilters = {
  sports: { id: number; code: string; name_ar: string; name_en: string; icon_url: string | null }[]
}

export type PitchesSearchParams = {
  search?: string
  sports?: string 
  status?: string
  page?: string
  pageSize?: string
}

export const statusOptions = [
  { value: "all", label: "الكل" },
  { value: "active", label: "متاح" },
  { value: "inactive", label: "غير متاح" },
] as const

export const PITCHES_PAGE_SIZES = [6, 9, 12]
