export type Sport =
  | "كرة القدم"
  | "كرة السلة"
  | "كرة اليد"
  | "التنس"
  | "تنس الطاولة"
  | "البادل"

export const sportOptions: Sport[] = [
  "كرة القدم",
  "كرة السلة",
  "كرة اليد",
  "التنس",
  "تنس الطاولة",
  "البادل",
]

export type BookingStatus = "completed" | "pending" | "cancelled"

export const bookingStatusLabels: Record<BookingStatus, string> = {
  completed: "مكتمل",
  pending: "قيد الانتظار",
  cancelled: "ملغي",
}

export type PaymentMethod = "card" | "instapay" | "cash"

export const paymentMethodLabels: Record<PaymentMethod, string> = {
  card: "بطاقة بنكية",
  instapay: "انستا باي",
  cash: "كاش نقداً",
}

export type BookingType = "individual" | "group"

export const bookingTypeLabels: Record<BookingType, string> = {
  individual: "حجز فردي",
  group: "حجز جماعي",
}


export const durationOptions = [60, 90, 120, 180]

export function formatDuration(minutes: number) {
  if (minutes === 60) return "ساعة"
  if (minutes === 90) return "ساعة ونصف"
  if (minutes === 120) return "ساعتان"
  if (minutes % 60 === 0) return `${minutes / 60} ساعات`
  return `${minutes} دقيقة`
}

export type Booking = {
  id: string
  code: string 
  bookingType: BookingType
  userName: string
  sport: Sport
  startAt: string 
  durationMinutes: number
  amount: number 
  deposit: number 
  paymentMethod: PaymentMethod
  status: BookingStatus
  createdAt: string 
  venueName: string
  venueAddress: string
  venueImage: string 
}


export type BookingFormValues = {
  venueName: string
  durationMinutes: string
  startTime: string // "20:00"
  paymentMethod: PaymentMethod
  amount: string
}