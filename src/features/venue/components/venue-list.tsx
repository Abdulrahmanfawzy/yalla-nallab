import { Suspense } from "react"
import { venues } from "../data"
import {
  applyFilters,
  paginate,
  parseFilters,
  type RawParams,
} from "../filters"
import { Pagination } from "./pagination"
import { ActiveFilters } from "./active-filters"
import { EmptyState } from "./empty-state"
import { FiltersPanel } from "./filters-panel"
import { SearchInput } from "./search-input"
import { VenueTable } from "./venue-table"
import { Skeleton } from "@/components/ui/skeleton"

type VenueListProps = {
  searchParams: Promise<RawParams>
}

const cities = [...new Set(venues.map((v) => v.city))]

async function VenueResults({ searchParams }: VenueListProps) {
  const params = await searchParams
  const q = params.q?.trim() ?? ""
  const filtered = applyFilters(venues, q, parseFilters(params))
  const result = paginate(filtered, params.page, params.size)

  if (filtered.length === 0) return <EmptyState />

  return (
    <div className="space-y-4">
      <VenueTable venues={result.items} />
      <Suspense fallback={null}>
        <Pagination
          page={result.page}
          pageSize={result.pageSize}
          totalPages={result.totalPages}
          total={result.total}
          from={result.from}
          to={result.to}
        />
      </Suspense>
    </div>
  )
}

function TableSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 5 }, (_, i) => (
        <Skeleton key={i} className="h-14 w-full" />
      ))}
    </div>
  )
}

export function VenueList({ searchParams }: VenueListProps) {
  return (
    <div className="space-y-4 rounded-xl border border-border bg-card p-4">
      <Suspense fallback={null}>
        <FiltersPanel cities={cities}>
          <SearchInput />
        </FiltersPanel>
        <ActiveFilters />
      </Suspense>
      <Suspense fallback={<TableSkeleton />}>
        <VenueResults searchParams={searchParams} />
      </Suspense>
    </div>
  )
}