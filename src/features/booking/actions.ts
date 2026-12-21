"use server"

import { revalidatePath } from "next/cache"
import { bookings } from "./data"
import type { BookingFormValues } from "./types"

const ROUTE = "/owner/bookings" 

export async function updateBooking(id: string, values: BookingFormValues) {
  const booking = bookings.find((b) => b.id === id)
  if (!booking) return

  booking.venueName = values.venueName
  booking.durationMinutes = Number(values.durationMinutes)
  booking.paymentMethod = values.paymentMethod
  booking.amount = Number(values.amount)

  booking.startAt = `${booking.startAt.slice(0, 10)}T${values.startTime}`

  revalidatePath(ROUTE)
}

export async function deleteBooking(id: string) {
  const index = bookings.findIndex((b) => b.id === id)
  if (index !== -1) bookings.splice(index, 1)
  revalidatePath(ROUTE)
}