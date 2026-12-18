import type { ReactNode } from "react"

import { Select } from "@/features/complaints/components/custom-complaints-select"

import {
  categoryOptions,
  priorityOptions,
  statusOptions,
} from "../config/complaint-options"
import type { ComplaintFilters } from "../types"

type ComplaintsFiltersProps = {
  filters: ComplaintFilters
  onChange: (patch: Partial<ComplaintFilters>) => void
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4.25">
      <span className="text-base font-medium text-ink-soft">{label}</span>
      {children}
    </div>
  )
}

export function ComplaintsFilters({ filters, onChange }: ComplaintsFiltersProps) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-6 px-4">
      <div className="flex w-full flex-col gap-3.25 lg:w-149">
        <label htmlFor="complaints-search" className="text-base font-medium text-ink-soft">
          بحث
        </label>
        <input
          id="complaints-search"
          type="search"
          value={filters.search}
          onChange={(event) => onChange({ search: event.target.value })}
          placeholder="رقم الشكوى أو اسم المستخدم"
          className="h-12 w-full rounded-xl border border-brand-line bg-surface-3 px-2 text-sm text-ink outline-hidden transition-colors placeholder:text-xs placeholder:text-ink-soft focus-visible:border-brand-bright [&::-webkit-search-cancel-button]:hidden"
        />
      </div>

      <div className="flex flex-wrap gap-12.5">
        <Field label="الحالة">
          <Select
            size="filter"
            ariaLabel="الحالة"
            value={filters.status}
            options={statusOptions}
            onValueChange={(status) => onChange({ status })}
          />
        </Field>

        <Field label="الأولوية">
          <Select
            size="filter"
            ariaLabel="الأولوية"
            value={filters.priority}
            options={priorityOptions}
            onValueChange={(priority) => onChange({ priority })}
          />
        </Field>

        <Field label="التصنيف">
          <Select
            size="filter"
            ariaLabel="التصنيف"
            value={filters.category}
            options={categoryOptions}
            onValueChange={(category) => onChange({ category })}
          />
        </Field>
      </div>
    </div>
  )
}
