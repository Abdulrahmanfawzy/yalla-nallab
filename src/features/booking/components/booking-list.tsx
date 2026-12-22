import { Suspense } from "react"
import { redirect } from "next/navigation"
import { Skeleton } from "@/components/ui/skeleton"
import {
  applyFilters,
  paginate,
  parseFilters,
  type RawParams,
} from "../filters"
import { getOwnerBookings } from "../api/booking.service"
import { ActiveFilters } from "./active-filters"
import { BookingTable } from "./booking-table"
import { EmptyState } from "./empty-state"
import { FiltersPanel } from "./filters-panel"
import { Pagination } from "./pagination"
import { SearchInput } from "./search-input"

type BookingListProps = {
  searchParams: Promise<RawParams>
}

async function BookingResults({ searchParams }: BookingListProps) {
  const params = await searchParams

  const bookings = await getOwnerBookings()
  if (!bookings) redirect("/login")

  const q = params.q?.trim() ?? ""
  const filtered = applyFilters(bookings, q, parseFilters(params))
  const result = paginate(filtered, params.page, params.size)

  if (filtered.length === 0) return <EmptyState />

  return (
    <div className="space-y-4">
      <BookingTable bookings={result.items} />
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

export function BookingList({ searchParams }: BookingListProps) {
  return (
    <div className="overflow-hidden rounded-[14px] border border-line-strong bg-card">
      <div className="space-y-2 p-4">
        <Suspense fallback={null}>
          <FiltersPanel>
            <SearchInput />
          </FiltersPanel>
          <ActiveFilters />
        </Suspense>
      </div>

      <div className="border-t border-line-strong px-6 py-8">
        <Suspense fallback={<TableSkeleton />}>
          <BookingResults searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  )
}