import { Suspense } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import { sports } from "../data"
import { applyFilters, parseFilters, type RawParams } from "../filters"
import { ActiveFilters } from "./active-filters"
import { EmptyState } from "./empty-state"
import { FiltersPanel } from "./filters-panel"
import { SearchInput } from "./search-input"
import { SportsGrid } from "./sports-grid"

type SportsListProps = {
  searchParams: Promise<RawParams>
}

async function SportsResults({ searchParams }: SportsListProps) {
  const params = await searchParams
  const q = params.q?.trim() ?? ""
  const filtered = applyFilters(sports, q, parseFilters(params))

  if (filtered.length === 0) return <EmptyState />
  return <SportsGrid sports={filtered} />
}

function GridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }, (_, i) => (
        <Skeleton key={i} className="h-72 w-full" />
      ))}
    </div>
  )
}

export function SportsList({ searchParams }: SportsListProps) {
  return (
    <div className="space-y-4 p-4">
      <Suspense fallback={null}>
        <FiltersPanel>
          <SearchInput />
        </FiltersPanel>
        <ActiveFilters />
      </Suspense>
      <Suspense fallback={<GridSkeleton />}>
        <SportsResults searchParams={searchParams} />
      </Suspense>
    </div>
  )
}