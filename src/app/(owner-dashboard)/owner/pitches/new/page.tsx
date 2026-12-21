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

  // لو دول فشلوا الصفحة تفضل شغالة
  const [filters, list] = await Promise.all([
    getCourtFilters().catch(() => null),
    // مؤقتاً: صورة الغلاف من الـ list لحد ما نعرف شكل images
    getOwnerCourts({}).catch(() => []),
  ])

  return (
    <PitchDetails
      court={court}
      amenities={filters?.amenities ?? court.amenities}
      coverUrl={list.find((c) => c.id === id)?.image_url ?? null}
    />
  )
}
