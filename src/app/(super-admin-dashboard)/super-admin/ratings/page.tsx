import { TablePagination } from "@/components/common/table-pagination"
import { PageHeader } from "@/components/rating/page-header"
import { RatingsStats } from "@/components/rating/ratings-stats"
import { ROWS } from "@/components/rating/rating"
import { RatingsTable } from "@/components/rating/rating-table"
import { TableToolbar } from "@/components/rating/table-toolbar"

type Props = {
  searchParams: Promise<{ q?: string; page?: string; pageSize?: string }>
}

export default async function RatingsPage({ searchParams }: Props) {
  const sp = await searchParams
  const q = (sp.q ?? "").trim()
  const pageSize = Number(sp.pageSize) || 5
  const page = Math.max(1, Number(sp.page) || 1)

  const filtered = q
    ? ROWS.filter((r) => r.user.includes(q) || r.court.includes(q))
    : ROWS
  const rows = filtered.slice((page - 1) * pageSize, page * pageSize)

  return (
    <main className="space-y-6 p-6">
      <PageHeader active="ratings" />
      <RatingsStats />

      <section className="space-y-4 rounded-2xl border border-line bg-surface-2 p-4">
        <TableToolbar />
        <div className="rounded-xl border border-line bg-surface">
          <RatingsTable rows={rows} />
        </div>
        <TablePagination total={filtered.length} page={page} pageSize={pageSize} />
      </section>
    </main>
  )
}