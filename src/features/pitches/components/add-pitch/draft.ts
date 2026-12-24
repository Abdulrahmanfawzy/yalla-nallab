export type Draft = {
  name: string
  sportId: string
  formatId: string
  governorateId: string
  cityId: string
  address: string
  description: string
  amenityIds: number[]
  images: File[]
  workingDays: number[]
  opensAt: string
  closesAt: string
  slotMinutes: string
  price: string
  peakHour: string
  peakPrice: string
  autoAccept: boolean
}

export const emptyDraft: Draft = {
  name: "", sportId: "", formatId: "", governorateId: "", cityId: "", address: "", description: "",
  amenityIds: [], images: [], workingDays: [], opensAt: "", closesAt: "", slotMinutes: "60",
  price: "", peakHour: "", peakPrice: "", autoAccept: true,
}


export const DAYS = [
  { value: 0, label: "السبت" },
  { value: 1, label: "الأحد" },
  { value: 2, label: "الإثنين" },
  { value: 3, label: "الثلاثاء" },
  { value: 4, label: "الأربعاء" },
  { value: 5, label: "الخميس" },
  { value: 6, label: "الجمعة" },
]

export const SLOT_OPTIONS = [
  { value: "30", label: "30 دقيقة" },
  { value: "60", label: "ساعة" },
  { value: "90", label: "ساعة ونصف" },
  { value: "120", label: "ساعتان" },
]

export const MAX_IMAGES = 8
export const MAX_IMAGE_MB = 5
export const ACCEPTED_IMAGES = ["image/jpeg", "image/png", "image/webp"]

export const hourLabel = (value: string | number) => {
  const h = typeof value === "number" ? value : parseInt(value, 10)
  return `${h % 12 || 12} ${h < 12 ? "ص" : "م"}`
}

export const HOUR_OPTIONS = Array.from({ length: 24 }, (_, h) => ({
  value: `${String(h).padStart(2, "0")}:00`,
  label: hourLabel(h),
}))

export function daysLabel(days: number[]) {
  const order = DAYS.map((d) => d.value)
  const idx = days.map((d) => order.indexOf(d)).sort((a, b) => a - b)
  if (!idx.length) return "-"
  const consecutive = idx.every((v, i) => i === 0 || v === idx[i - 1] + 1)
  if (consecutive && idx.length > 2) return `${DAYS[idx[0]].label} إلى ${DAYS[idx[idx.length - 1]].label}`
  return idx.map((i) => DAYS[i].label).join("، ")
}

export function validateStep(step: number, d: Draft): string | null {
  if (step === 1) {
    if (!d.name.trim()) return "اكتب اسم الملعب."
    if (!d.sportId) return "اختر نوع الرياضة."
    if (!d.formatId) return "اختر حجم الملعب."
    if (!d.governorateId || !d.cityId) return "اختر المحافظة والمدينة."
    if (!d.address.trim()) return "اكتب العنوان بالتفصيل."
  }
  if (step === 2 && d.images.length === 0) return "أضف صورة واحدة على الأقل."
  if (step === 3) {
    if (d.workingDays.length === 0) return "اختر يوم عمل واحد على الأقل."
    if (!d.opensAt || !d.closesAt) return "حدد ساعة الفتح وساعة الإغلاق."
    if (d.closesAt <= d.opensAt) return "ساعة الإغلاق لازم تكون بعد ساعة الفتح."
    if (!(Number(d.price) > 0)) return "اكتب سعر الساعة."
    if (!d.peakHour) return "اختر ساعة الذروة."
    if (!(Number(d.peakPrice) > 0)) return "اكتب سعر ساعة الذروة."
    if (Number(d.peakPrice) <= Number(d.price)) return "سعر ساعة الذروة لازم يكون أكبر من سعر الساعة."
    if (d.peakHour < d.opensAt || d.peakHour >= d.closesAt) return "ساعة الذروة لازم تكون خلال مواعيد العمل."
  }
  return null
}

export function buildFormData(d: Draft) {
  const f = new FormData()
  f.set("court_name", d.name.trim())
  f.set("sport_format_id", d.formatId)
  f.set("city_id", d.cityId)
  f.set("address_line", d.address.trim())
  if (d.description.trim()) f.set("description", d.description.trim())
  d.amenityIds.forEach((id, i) => f.append(`amenity_ids[${i}]`, String(id)))
  d.workingDays.forEach((day, i) => f.append(`working_days[${i}]`, String(day)))
  f.set("opens_at", d.opensAt)
  f.set("closes_at", d.closesAt)
  f.set("slot_duration_minutes", d.slotMinutes)
  f.set("base_hourly_rate", d.price)
  f.set("peak_hour", d.peakHour)
  f.set("peak_hourly_rate", d.peakPrice)
  f.set("auto_accept_bookings", d.autoAccept ? "1" : "0")
  d.images.forEach((img, i) => f.append(`images[${i}]`, img))

  return f
}
