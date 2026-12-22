import type { Booking } from "../types"

export function toBooking(raw: any): Booking {
  return {
    id: String(raw.id),
    code: raw.code,
    bookingType: raw.booking_type,
    userName: raw.user?.name ?? "—",
    sport: raw.sport,
    startAt: raw.start_at,
    durationMinutes: Number(raw.duration_minutes),
    amount: Number(raw.amount),
    deposit: Number(raw.deposit),
    paymentMethod: raw.payment_method,
    status: raw.status,
    createdAt: raw.created_at,
    venueName: raw.venue?.name ?? "—",
    venueAddress: raw.venue?.address ?? "",
    venueImage: raw.venue?.image ?? "",
  }
}