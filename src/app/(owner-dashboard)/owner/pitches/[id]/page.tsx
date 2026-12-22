import { notFound } from "next/navigation"

import { fixImageUrl, getCourtFilters, getGovernorates, getOwnerCourt } from "@/features/pitches/api"
import { PitchDetails } from "@/features/pitches/components/pitch-details"
import { ApiError } from "@/lib/api"

export default async function PitchDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id)
  if (!Number.isInteger(id)) notFound()

  const court = await getOwnerCourt(id).catch((e) => {
    if (e instanceof ApiError && e.status === 404) notFound()
    throw e
  })
  court.images = court.images.map((i) => ({ ...i, url: fixImageUrl(i.url) ?? i.url }))

  // لو دول فشلوا الصفحة تفضل شغالة
  const [filters, governorates] = await Promise.all([
    getCourtFilters().catch(() => null),
    getGovernorates().catch(() => []),
  ])

  const all = filters?.amenities ?? []
  const amenities = [...all, ...court.amenities.filter((a) => !all.some((x) => x.id === a.id))]

  return (
    <PitchDetails
      // key بيتغير لما الداتا تتغير بعد الحفظ، فالفورم يتبني من جديد بالقيم الجديدة
      key={JSON.stringify(court)}
      court={court}
      amenities={amenities}
      sports={filters?.sports ?? []}
      governorates={governorates}
    />
  )
}
