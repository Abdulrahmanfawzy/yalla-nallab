import { notFound } from "next/navigation"

import { getCourtFilters, getOwnerCourt, getOwnerCourts } from "@/features/pitches/api"
import { PitchDetails } from "@/features/pitches/components/pitch-details"
import { ApiError } from "@/lib/api"

export default async function PitchDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id)
  if (!Number.isInteger(id)) notFound()

  const court = await getOwnerCourt(id).catch((e) => {
    if (e instanceof ApiError && e.status === 404) notFound()
    throw e
  })

 
  const [filters, list] = await Promise.all([
    getCourtFilters().catch(() => null),
   
    getOwnerCourts({}).catch(() => []),
  ])

 
  const all = filters?.amenities ?? []
  const amenities = [...all, ...court.amenities.filter((a) => !all.some((x) => x.id === a.id))]

  return (
    <PitchDetails
      court={court}
      amenities={amenities}
      coverUrl={list.find((c) => c.id === id)?.image_url ?? null}
    />
  )
}
