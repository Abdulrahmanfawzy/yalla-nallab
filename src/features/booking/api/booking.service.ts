import "server-only"
import { getAccessToken } from "@/lib/get-access-token"
import type { Booking, Sport } from "./types"

type ApiBooking = {
  id: number
  booking_code: string
  customer: { id: number; name: string } | null
  court: { id: number; name: string; sport: string; venue_name: string } | null
  starts_at: string
  duration_minutes: number
  amount: number
  payment_method: Booking["paymentMethod"]
  status: Booking["status"]
}

// The API says "بادل", but the Sport type uses "البادل"
function toSport(sport = ""): Sport {
  return (sport === "بادل" ? "البادل" : sport) as Sport
}

function toBooking(raw: ApiBooking): Booking {
  return {
    id: String(raw.id),
    code: raw.booking_code,
    userName: raw.customer?.name ?? "—",
    sport: toSport(raw.court?.sport),
    startAt: raw.starts_at.slice(0, 16), // "2026-12-19T20:00"
    durationMinutes: raw.duration_minutes,
    amount: raw.amount,
    paymentMethod: raw.payment_method,
    status: raw.status,
    venueName: raw.court?.venue_name ?? "",
    venueAddress: "", // not sent by the API
    venueImage: "",
  }
}

export async function getOwnerBookings(query = new URLSearchParams()) {
  const accessToken = await getAccessToken()
  if (!accessToken) return null

  query.set("per_page", "25")

  const response = await fetch(`${process.env.API}/api/owner/bookings?${query}`, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  })

  const data = await response.json()

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to load bookings")
  }
console.log(data.data)
  return (data.data as ApiBooking[]).map(toBooking)
}