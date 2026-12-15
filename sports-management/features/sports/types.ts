export type SportKind = "team" | "individual"

export const sportKindLabels: Record<SportKind, string> = {
  team: "رياضة جماعية",
  individual: "رياضة فردية",
}

export type Sport = {
  id: string
  name: string
  description: string
  kind: SportKind
  minPlayers: number 
  maxPlayers: number 
  image: string 
  venuesCount: number 
  bookingsCount: number 
  revenue: number 
  availableVenues: number 
  createdAt: string // ISO date
  active: boolean
  topVenues: { name: string; bookings: number }[] 
}

export type SportFormValues = {
  name: string
  description: string
  minPlayers: string
  maxPlayers: string
  kind: SportKind
  image: string
}