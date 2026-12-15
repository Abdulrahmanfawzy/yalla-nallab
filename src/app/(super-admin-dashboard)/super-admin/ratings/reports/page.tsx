import { TablePagination } from "@/components/common/table-pagination"
import { PageHeader } from "@/components/rating/page-header"
import { REPORTS } from "@/components/rating/report"
import { ReportsTable } from "@/components/rating/report-table"
import { RatingsStats } from "@/components/rating/ratings-stats"
import { TableToolbar } from "@/components/rating/table-toolbar"

type Props = {
  searchParams: Promise<{ q?: string; page?: string; pageSize?: string }>
}

export default async function ReportsPage({ searchParams }: Props) {
  const sp = await searchParams
  const q = (sp.q ?? "").trim()
  const pageSize = Number(sp.pageSize) || 5
  const page = Math.max(1, Number(sp.page) || 1)

  const filtered = q
    ? REPORTS.filter(
        (r) => r.user.includes(q) || r.target.includes(q) || r.reason.includes(q)
      )
    : REPORTS
  const rows = filtered.slice((page - 1) * pageSize, page * pageSize)

  return (
    <main className="space-y-6 p-6">
      <PageHeader active="reports" />
      <RatingsStats />

      <section className="space-y-4 rounded-2xl border border-line bg-surface-2 p-4">
        <TableToolbar />
        <div className="rounded-xl border border-line bg-surface">
          <ReportsTable rows={rows} />
        </div>
        <TablePagination total={filtered.length} page={page} pageSize={pageSize} />
      </section>
    </main>
  )
}