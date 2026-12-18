import type { SelectOption } from "@/features/users/components/users-select"

// TODO: placeholder options until the real lists (sports, sizes, cities, services) come from the API
export const SPORT_OPTIONS: SelectOption[] = [
  { value: "football", label: "كرة قدم" },
  { value: "basketball", label: "كرة سلة" },
  { value: "tennis", label: "تنس" },
  { value: "padel", label: "بادل" },
  { value: "volleyball", label: "كرة طائرة" },
]

export const PITCH_SIZE_OPTIONS: SelectOption[] = [
  { value: "5x5", label: "5×5" },
  { value: "7x7", label: "7×7" },
  { value: "11x11", label: "11×11" },
]

export const CITY_OPTIONS: SelectOption[] = [
  { value: "cairo", label: "القاهرة" },
  { value: "giza", label: "الجيزة" },
  { value: "alexandria", label: "الإسكندرية" },
  { value: "luxor", label: "الأقصر" },
  { value: "aswan", label: "أسوان" },
]

export const SERVICE_OPTIONS: SelectOption[] = [
  { value: "parking", label: "مواقف سيارات" },
  { value: "cafeteria", label: "كافيتريا" },
  { value: "night-lighting", label: "إضاءة ليلية" },
  { value: "changing-rooms", label: "غرف تبديل" },
  { value: "showers", label: "دش" },
]
