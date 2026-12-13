import { PageActions } from "@/features/venue/components/page-actions"
import { StatsCards } from "@/features/venue/components/stats-cards"
import { VenueList } from "@/features/venue/components/venue-list"
import type { RawParams } from "@/features/venue/filters"

type PageProps = {
  searchParams: Promise<RawParams>
}

export default function VenuePage({ searchParams }: PageProps) {
  return (
    <div className="space-y-6 flex flex-col gap-6 w-{1129px} top-32 start-10">
      <div className="flex w-full justify-between gap-4">
        <div className="flex w-{360px} flex-col gap-4">
          <h2 className="text-heading-6">مرحبا بك في يلا نلعب</h2>
          <p className="mt-1 text-label-md text-muted-foreground">
            إدارة ومتابعة جميع الملاعب المسجلة على منصة يلا نلعب.
          </p>
        </div>
        <PageActions />
      </div>
      <StatsCards />
      <VenueList searchParams={searchParams} />
    </div>
  )
}