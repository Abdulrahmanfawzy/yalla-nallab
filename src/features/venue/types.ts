export type Sport =
  | "كرة القدم"
  | "كرة السلة"
  | "كرة اليد"
  | "التنس"
  | "تنس الطاولة"
  | "البادل"

export type Facility =
  | "مواقف سيارات"
  | "غرف تغيير ملابس"
  | "الإضاءة"
  | "تأجير المعدات"

export type VenueStatus = "active" | "paused" | "pending"

export type Venue = {
  id: string
  name: string
  city: string
  area: string
  address: string 
  ownerName: string
  phone: string
  email: string
  workingHours: string 
  pricePerHour: number
  sports: Sport[]
  facilities: Facility[]
  status: VenueStatus
  rating: number
  createdAt: string 
  bookingsCount: number
  revenue: number // 
  cancellationPolicy: string
  images: string[] // 
}