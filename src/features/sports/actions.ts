"use server"

import { revalidatePath } from "next/cache"
import { sports } from "./data"
import type { SportFormValues } from "./types"

const ROUTE = "/sports"

export async function createSport(values: SportFormValues) {
  sports.unshift({
    id: crypto.randomUUID(),
    name: values.name,
    description: values.description,
    kind: values.kind,
    minPlayers: Number(values.minPlayers),
    maxPlayers: Number(values.maxPlayers),
    image: values.image,
    venuesCount: 0,
    bookingsCount: 0,
    revenue: 0,
    availableVenues: 0,
    createdAt: new Date().toISOString().slice(0, 10),
    active: true,
    topVenues: [],
  })
  revalidatePath(ROUTE)
}

export async function updateSport(id: string, values: SportFormValues) {
  const sport = sports.find((s) => s.id === id)
  if (!sport) return
  sport.name = values.name
  sport.description = values.description
  sport.kind = values.kind
  sport.minPlayers = Number(values.minPlayers)
  sport.maxPlayers = Number(values.maxPlayers)
  sport.image = values.image
  revalidatePath(ROUTE)
}

export async function deleteSport(id: string) {
  const index = sports.findIndex((s) => s.id === id)
  if (index !== -1) sports.splice(index, 1)
  revalidatePath(ROUTE)
}