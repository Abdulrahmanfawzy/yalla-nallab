"use server"

import { revalidatePath } from "next/cache"
import { venues } from "./data"
import type { VenueFormValues } from "./components/form-dialog"
import type { Facility, Sport, VenueStatus } from "./types"

export async function createVenue(values: VenueFormValues) {
  venues.unshift({
    id: crypto.randomUUID(),
    name: values.name,
    city: values.city,
    area: values.area,
    address: values.address,
    ownerName: values.ownerName,
    phone: values.phone,
    email: "",
    workingHours: values.workingHours,
    pricePerHour: Number(values.price),
    sports: values.sports as Sport[],
    facilities: values.facilities as Facility[],
    status: "pending",
    rating: 0,
    bookingsCount: 0,
    revenue: 0,
    cancellationPolicy: "",
    images: [],
    createdAt: new Date().toISOString().slice(0, 10),
  })
  revalidatePath("/venue")
}

export async function updateVenue(id: string, values: VenueFormValues) {
  const venue = venues.find((v) => v.id === id)
  if (!venue) return
  venue.name = values.name
  venue.city = values.city
  venue.area = values.area
  venue.address = values.address
  venue.ownerName = values.ownerName
  venue.phone = values.phone
  venue.workingHours = values.workingHours
  venue.pricePerHour = Number(values.price)
  venue.sports = values.sports as Sport[]
  venue.facilities = values.facilities as Facility[]
  venue.status = values.status as VenueStatus
  revalidatePath("/venue")
}

export async function deleteVenue(id: string) {
  const index = venues.findIndex((v) => v.id === id)
  if (index !== -1) venues.splice(index, 1)
  revalidatePath("/venue")
}