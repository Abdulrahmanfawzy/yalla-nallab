import { ChevronLeft, ChevronRight } from "lucide-react"

import { Select, type SelectOption } from "@/components/ui/select"
import { cn } from "@/lib/utils"

import { PAGE_SIZE_OPTIONS } from "../config/filter-options"
import { getVisiblePages } from "../lib/filter-users"

type UsersPaginationProps = {
  page: number
  pageCount: number
  pageSize: number
  from: number
  to: number
  total: number
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
}

type PageSizeValue = (typeof PAGE_SIZE_OPTIONS)[number]

const pageSizeOptions: readonly SelectOption<PageSizeValue>[] =
  PAGE_SIZE_OPTIONS.map((size) => ({ value: size, label: size }))

const buttonClass =
  "inline-flex h-8 min-w-8 items-center justify-center gap-1 rounded-lg border-[0.8px] border-line-strong bg-card px-2.5 text-xs font-semibold text-ink-soft transition-colors hover:bg-surface-4 disabled:pointer-events-none disabled:opacity-40"

export function UsersPagination({
  page,
  pageCount,
  pageSize,
  from,
  to,
  total,
  onPageChange,
  onPageSizeChange,
}: UsersPaginationProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <nav aria-label="التنقل بين الصفحات" className="flex items-center gap-2">
        <button
          type="button"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
          className={cn(buttonClass, "px-3 font-medium text-ink")}
        >
          <ChevronRight className="size-3.5" aria-hidden />
          السابق
        </button>

        {getVisiblePages(page, pageCount).map((number) => (
          <button
            key={number}
            type="button"
            aria-current={number === page ? "page" : undefined}
            onClick={() => onPageChange(number)}
            className={cn(
              buttonClass,
              "aria-[current=page]:border-transparent aria-[current=page]:bg-primary aria-[current=page]:text-ink",
            )}
          >
            {number}
          </button>
        ))}

        <button
          type="button"
          disabled={page === pageCount}
          onClick={() => onPageChange(page + 1)}
          className={cn(buttonClass, "px-3 font-medium text-ink")}
        >
          التالي
          <ChevronLeft className="size-3.5" aria-hidden />
        </button>
      </nav>

      <div className="flex items-center gap-4 text-sm text-ink-soft">
        <span>عدد الصفوف المعروضة:</span>
        <Select
          size="sm"
          ariaLabel="عدد الصفوف المعروضة"
          value={String(pageSize) as PageSizeValue}
          options={pageSizeOptions}
          onValueChange={(size) => onPageSizeChange(Number(size))}
        />
        <span>
          {total === 0 ? "لا توجد نتائج" : `عرض ${from} - ${to} من ${total}`}
        </span>
      </div>
    </div>
  )
}
