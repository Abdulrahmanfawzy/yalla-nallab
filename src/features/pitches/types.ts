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

export type SportFormat = { id: number; name_ar: string; min_players?: number; max_players?: number }
export type Sport = {
  id: number
  code: string
  name_ar: string
  name_en: string
  icon_url: string | null
  formats: SportFormat[]
}
export type Amenity = { id: number; name?: string; name_ar?: string; icon?: string | null }
export type CourtFilters = { sports: Sport[]; amenities?: Amenity[] }
export type Governorate = { id: number; name_ar: string }
export type City = { id: number; governorate_id: number; name_ar: string }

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

export type OwnerCourtDetails = {
  id: number
  name: string
  description: string | null
  sport: string
  sport_format: { id: number; name: string; min_players: number; max_players: number }
  venue: {
    id: number
    name: string
    address: string
    city: string
    city_id: number
    governorate: string
    governorate_id: number
  }
  images: CourtImage[]
  amenities: Amenity[]
  schedule: {
    working_days: number[]
    operating_hours: { day_of_week: number; opens_at: string; closes_at: string; is_closed: boolean }[]
    slot_duration_minutes: number
    base_hourly_rate: number
    currency: string
    peak_hour: string | null
    peak_hourly_rate: number | null
    peak_pricing_rules: { day_of_week: number; starts_at: string; ends_at: string; hourly_rate: number; priority?: number }[]
    auto_accept_bookings: boolean
  }
  status: string
}

export type CourtImage = { id: number; url: string; is_primary: boolean; sort_order: number }