"use client"

import { useComplaintsTable } from "../hooks/use-complaints-table"
import type { Complaint } from "../types"
import { ComplaintsFilters } from "./complaints-filters"
import { ComplaintsTable } from "./complaints-table"

export function ComplaintsManagement({ complaints }: { complaints: Complaint[] }) {
  const { filters, rows, updateFilters } = useComplaintsTable(complaints)

  return (
    <section
      aria-label="قائمة الشكاوي"
      className="flex flex-col gap-14 rounded-[14px] bg-card py-8"
    >
      <div className="flex flex-col gap-3.5">
        <h3 className="px-5.5 py-2.5 text-base font-bold text-ink-soft">
          قائمة الشكاوي
        </h3>
        <ComplaintsFilters filters={filters} onChange={updateFilters} />
      </div>

      <ComplaintsTable complaints={rows} />
    </section>
  )
}
