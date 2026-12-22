import { Search, SlidersHorizontal } from "lucide-react"

type BookingsToolbarProps = {
  search: string
  onSearchChange: (value: string) => void
}

export function BookingsToolbar({ search, onSearchChange }: BookingsToolbarProps) {
  return (
    <div className="flex h-22.5 items-center gap-4 border-b-[0.3px] border-line-strong">
      <label className="flex h-12 min-w-0 flex-1 items-center gap-2 rounded-[14px] border-[1.5px] border-line-strong bg-surface-3 px-3 transition-colors focus-within:border-line-brand">
        <Search className="size-4 shrink-0 text-ink-soft" aria-hidden />
        <span className="sr-only">البحث في الحجوزات</span>
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="ابحث باسم العميل أو بالتاريخ..."
          className="min-w-0 flex-1 bg-transparent text-base text-ink outline-hidden placeholder:text-ink-soft [&::-webkit-search-cancel-button]:hidden"
        />
      </label>

      <button
        type="button"
        className="flex h-12 w-23 shrink-0 items-center justify-between rounded-[14px] border border-line-strong bg-brand/17 px-4 text-base font-medium text-ink transition-colors hover:bg-brand/25"
      >
        <SlidersHorizontal className="size-4" aria-hidden />
        فلتر
      </button>
    </div>
  )
}