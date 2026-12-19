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
  sports: { id: number; name: string }[]
}

export type PitchesSearchParams = {
  search?: string
  sport_id?: string
  status?: string
  page?: string
}

export const statusOptions = [
  { value: "all", label: "الكل" },
  { value: "active", label: "متاح" },
  { value: "inactive", label: "غير متاح" },
] as const
