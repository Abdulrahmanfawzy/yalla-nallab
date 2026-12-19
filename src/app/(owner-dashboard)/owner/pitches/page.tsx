import { Suspense } from "react"

import { getCourtFilters, getOwnerCourts } from "@/features/pitches/api"
import { PitchCard } from "@/features/pitches/components/pitch-card"
import { PitchesToolbar } from "@/features/pitches/components/pitches-toolbar"
import type { PitchesSearchParams } from "@/features/pitches/types"

type PageProps = { searchParams: Promise<PitchesSearchParams> }

export default async function OwnerPitchesPage({ searchParams }: PageProps) {
  const params = await searchParams

  const [courtsRes, filtersRes] = await Promise.allSettled([
    getOwnerCourts(params),
    getCourtFilters(),
  ])
  const sports = filtersRes.status === "fulfilled" ? filtersRes.value.sports ?? [] : []

  return (
    <div className="mt-6 mb-12 ms-6 me-10 flex flex-col gap-6">
      <Suspense>
        <PitchesToolbar sports={sports} />
      </Suspense>

      {courtsRes.status === "rejected" ? (
        <p className="py-16 text-center text-muted-foreground">
          {courtsRes.reason instanceof Error ? courtsRes.reason.message : "تعذر تحميل الملاعب"}
        </p>
      ) : courtsRes.value.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">لا توجد ملاعب مطابقة.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {courtsRes.value.map((court) => (
            <PitchCard key={court.id} court={court} />
          ))}
        </div>
      )}
    </div>
  )
}
