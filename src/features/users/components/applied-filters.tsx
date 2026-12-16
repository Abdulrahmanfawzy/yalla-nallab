import { X } from "lucide-react"

import type { AppliedChip, FilterKey } from "../types"

type AppliedFiltersProps = {
  chips: AppliedChip[]
  onRemove: (key: FilterKey) => void
  onClearAll: () => void
}

export function AppliedFilters({
  chips,
  onRemove,
  onClearAll,
}: AppliedFiltersProps) {
  return (
    <div className="flex min-h-17 flex-wrap items-center gap-4 px-1 pt-3">
      {chips.map((chip) => (
        <span
          key={chip.key}
          className="inline-flex h-10.5 items-center gap-1.5 rounded-[14px] border-[0.8px] border-brand/50 bg-brand/30 px-3 text-base font-medium  text-lime"
        >
          {chip.label}
          <button
            type="button"
            aria-label={`إزالة فلتر ${chip.label}`}
            onClick={() => onRemove(chip.key)}
            className="grid size-4 place-items-center rounded-full outline-hidden transition-colors hover:bg-brand/40 focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="size-3" aria-hidden />
          </button>
        </span>
      ))}

      <button
        type="button"
        onClick={onClearAll}
        className="px-2.5 py-1 text-base font-medium text-ink transition-colors hover:text-lime-soft"
      >
        مسح الكل
      </button>
    </div>
  )
}
