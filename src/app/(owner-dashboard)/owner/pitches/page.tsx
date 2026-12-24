import { Suspense } from "react"

import { getCourtFilters, getOwnerCourts } from "@/features/pitches/api"
import { PitchCard } from "@/features/pitches/components/pitch-card"
import { PitchesPagination } from "@/features/pitches/components/pitches-pagination"
import { PitchesToolbar } from "@/features/pitches/components/pitches-toolbar"
import { PITCHES_PAGE_SIZES, type PitchesSearchParams } from "@/features/pitches/types"

type PageProps = { searchParams: Promise<PitchesSearchParams> }

export default async function OwnerPitchesPage({ searchParams }: PageProps) {
  const params = await searchParams

  const [courtsRes, filtersRes] = await Promise.allSettled([
    getOwnerCourts(params),
    getCourtFilters(),
  ])
  const filters = filtersRes.status === "fulfilled" ? filtersRes.value : null
  const sports = Array.isArray(filters?.sports) ? filters.sports : []

  const courts = courtsRes.status === "fulfilled" ? courtsRes.value : []
  const pageSize = PITCHES_PAGE_SIZES.includes(Number(params.pageSize)) ? Number(params.pageSize) : PITCHES_PAGE_SIZES[0]
  const totalPages = Math.max(1, Math.ceil(courts.length / pageSize))
  const page = Math.min(Math.max(1, Number(params.page) || 1), totalPages)
  const pageCourts = courts.slice((page - 1) * pageSize, page * pageSize)

  return (
    <div className="mx-4 mt-4 mb-8 flex flex-col gap-6 lg:mt-6 lg:mb-12 lg:ms-6 lg:me-10">
      <Suspense>
        <PitchesToolbar sports={sports} />
      </Suspense>

      {courtsRes.status === "rejected" ? (
        <p className="py-16 text-center text-muted-foreground">
          {courtsRes.reason instanceof Error ? courtsRes.reason.message : "تعذر تحميل الملاعب"}
        </p>
      ) : courts.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">لا توجد ملاعب مطابقة.</p>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {pageCourts.map((court) => (
              <PitchCard key={court.id} court={court} />
            ))}
          </div>
          <PitchesPagination
            total={courts.length}
            page={page}
            pageSize={pageSize}
            pageSizeOptions={PITCHES_PAGE_SIZES}
          />
        </>
      )}
    </div>
  )
}
