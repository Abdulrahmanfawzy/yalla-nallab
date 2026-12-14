import { PageActions } from "@/features/sports/components/page-actions"
import { SportsList } from "@/features/sports/components/sports-list"
import { StatsCards } from "@/features/sports/components/stats-cards"
import type { RawParams } from "@/features/sports/filters"

type PageProps = {
  searchParams: Promise<RawParams>
}

export default function SportsPage({ searchParams }: PageProps) {
  return (
    <div className="flex flex-col space-y-6 mt-6 ms-6 mb-12.15 me-10">
      <div className="flex flex-wrap w-full items-start justify-between gap-4 mb-6">
        <div className="flow flow-col gap-4">
          <h2 className="text-heading-6">مرحبا بك في يلا نلعب</h2>
          <p className="mt-1 text-label-md text-muted-foreground">
            إدارة وتنظيم الرياضات المتاحة على منصة يلا نلعب.
          </p>
        </div>
        <PageActions />
      </div>
      <StatsCards />
      <SportsList searchParams={searchParams} />
    </div>
  )
}