import { TablePagination } from "@/components/common/table-pagination"
import { OffersHeader } from "@/components/offers/offers-header"
import { OffersTable } from "@/components/offers/offers-table"
import { OFFERS } from "@/components/offers/offers"
import { TableToolbar } from "@/components/rating/table-toolbar"

type Props = {
  searchParams: Promise<{ q?: string; page?: string; pageSize?: string }>
}

export default async function OffersPage({ searchParams }: Props) {
  const sp = await searchParams
  const q = (sp.q ?? "").trim()
  const pageSize = Number(sp.pageSize) || 5
  const page = Math.max(1, Number(sp.page) || 1)

  const filtered = q
    ? OFFERS.filter(
        (o) => o.court.includes(q) || o.title.includes(q) || o.code.toLowerCase().includes(q.toLowerCase())
      )
    : OFFERS
  const rows = filtered.slice((page - 1) * pageSize, page * pageSize)

  return (
    <main className="space-y-6 p-6">
      <OffersHeader />

      <section className="space-y-4 rounded-2xl border border-line bg-surface-2 p-4">
        <TableToolbar />
        <div className="rounded-xl border border-line bg-surface">
          <OffersTable rows={rows} />
        </div>
        <TablePagination total={filtered.length} page={page} pageSize={pageSize} />
      </section>
    </main>
  )
}