export type BookingStatus = "confirmed" | "pending" | "cancelled"

export type PaymentMethod = "vodafone-cash" | "visa" | "instapay"
import type { StaticImageData } from "next/image"
export type OwnerBooking = {
  id: string
  customer: string
  amount: number
  status: BookingStatus
  paymentMethod: PaymentMethod
  date: string
  time: string
}

export type BookingDialog = {
  type: "cancel" | "contact"
  bookingId: string
}

export type PeakHour = {
  label: string
  value: number
}

export type WorkingDay = {
  day: string
  hours: string
}
export type ProfileStat = {
  id: string
  label: string
  value: string
  withStar?: boolean
}

export type PitchProfile = {
  name: string
  location: string
  joinedAt: string
  verified: boolean
  cover: StaticImageData
  avatar: StaticImageData
  stats: ProfileStat[]
}