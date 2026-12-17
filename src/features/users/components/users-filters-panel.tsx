import type { ReactNode } from "react"
import { Check, RotateCcw } from "lucide-react"


import { cn } from "@/lib/utils"

import {
  DEFAULT_FILTERS,
  bookingsOptions,
  dateOptions,
  levelOptions,
  statusOptions,
} from "../config/filter-options"
import type { UsersFilters } from "../types"
import { Select } from "./users-select"

type UsersFiltersPanelProps = {
  filters: UsersFilters
  cityOptions: readonly SelectOption[]
  onChange: (patch: Partial<UsersFilters>) => void
  onApply: () => void
  onReset: () => void
}

type FieldProps = {
  label: string
  className?: string
  children: ReactNode
}

function Field({ label, className, children }: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <span className="text-base font-medium text-ink-soft">{label}</span>
      {children}
    </div>
  )
}

const dateInputClass =
  "h-11 min-w-0 flex-1 rounded-[14px] border border-brand/80 bg-brand/30 px-3 text-sm font-medium text-ink outline-hidden transition-colors focus-visible:border-line-brand"

export function UsersFiltersPanel({
  filters,
  cityOptions,
  onChange,
  onApply,
  onReset,
}: UsersFiltersPanelProps) {
  return (
    <div id="users-filters">
      <div className="grid gap-4 border-b-[0.3px] border-line-strong py-3.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-11">
        <Field label="حالة الحساب">
          <Select
            ariaLabel="حالة الحساب"
            value={filters.status}
            options={statusOptions}
            highlighted={filters.status !== DEFAULT_FILTERS.status}
            onValueChange={(status) => onChange({ status })}
          />
        </Field>

        <Field label="مستوى اللاعب">
          <Select
            ariaLabel="مستوى اللاعب"
            value={filters.level}
            options={levelOptions}
            highlighted={filters.level !== DEFAULT_FILTERS.level}
            onValueChange={(level) => onChange({ level })}
          />
        </Field>

        <Field label="تاريخ التسجيل">
          <Select
            ariaLabel="تاريخ التسجيل"
            value={filters.date}
            options={dateOptions}
            highlighted={filters.date !== DEFAULT_FILTERS.date}
            onValueChange={(date) => onChange({ date })}
          />
        </Field>
      </div>

      <div className="flex flex-wrap gap-4 border-b-[0.3px] border-line-strong py-6 lg:gap-x-8">
        <Field label="المدينة" className="w-full lg:w-82.5">
          <Select
            ariaLabel="المدينة"
            value={filters.city}
            options={cityOptions}
            highlighted={filters.city !== DEFAULT_FILTERS.city}
            onValueChange={(city) => onChange({ city })}
          />
        </Field>

        <Field label="عدد الحجوزات" className="w-full lg:w-82.5">
          <Select
            ariaLabel="عدد الحجوزات"
            value={filters.bookings}
            options={bookingsOptions}
            highlighted={filters.bookings !== DEFAULT_FILTERS.bookings}
            onValueChange={(bookings) => onChange({ bookings })}
          />
        </Field>

        {filters.date === "custom" && (
          <Field label="الفترة الزمنية" className="w-full lg:w-82.5">
            <div className="flex gap-2">
              <input
                type="date"
                aria-label="من تاريخ"
                value={filters.dateFrom}
                max={filters.dateTo || undefined}
                onChange={(event) => onChange({ dateFrom: event.target.value })}
                className={dateInputClass}
              />
              <input
                type="date"
                aria-label="إلى تاريخ"
                value={filters.dateTo}
                min={filters.dateFrom || undefined}
                onChange={(event) => onChange({ dateTo: event.target.value })}
                className={dateInputClass}
              />
            </div>
          </Field>
        )}
      </div>

      <div className="flex h-16.75 items-center justify-end gap-2">
        <button
          type="button"
          onClick={onReset}
          className="flex h-12 w-41.25 items-center justify-center gap-2 rounded-[14px] border-[0.8px] border-line-strong bg-surface-3 px-3.5 py-2 text-base font-semibold text-ink transition-colors hover:bg-surface-4"
        >
          <RotateCcw className="size-5" aria-hidden />
          إعادة تعيين
        </button>

        <button
          type="button"
          onClick={onApply}
          className="flex h-12 w-41.25 items-center justify-center gap-2 rounded-[14px] bg-brand/37 px-4 py-2 text-base font-semibold text-ink transition-colors hover:bg-brand/50"
        >
          <Check className="size-5" aria-hidden />
          تطبيق الفلاتر
        </button>
      </div>
    </div>
  )
}
