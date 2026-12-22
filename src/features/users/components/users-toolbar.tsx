import { Search, SlidersHorizontal } from "lucide-react"

type UsersToolbarProps = {
  search: string
  onSearchChange: (value: string) => void
  isFiltersOpen: boolean
  onToggleFilters: () => void
}

export function UsersToolbar({
  search,
  onSearchChange,
  isFiltersOpen,
  onToggleFilters,
}: UsersToolbarProps) {
  return (
    <div className="flex h-22.5 items-center gap-4 border-b-[0.3px] border-line-strong">
      <label className="flex h-12 min-w-0 flex-1 items-center gap-2 rounded-[14px] border-[1.5px] border-line-strong bg-surface-3 px-3 transition-colors focus-within:border-line-brand">
        <Search className="size-4 shrink-0 text-ink-soft" aria-hidden />
        <span className="sr-only">البحث في المستخدمين</span>
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="ابحث باسم المستخدم أو رقم الموبايل..."
          className="min-w-0 flex-1 bg-transparent text-base text-ink outline-hidden placeholder:text-ink-soft [&::-webkit-search-cancel-button]:hidden"
        />
      </label>

      <button
        type="button"
        aria-expanded={isFiltersOpen}
        aria-controls="users-filters"
        onClick={onToggleFilters}
        className="flex h-12 w-23 shrink-0 items-center justify-between rounded-[14px] border border-line-strong bg-brand/17 px-4 text-base font-medium text-ink transition-colors hover:bg-brand/25"
      >
        <SlidersHorizontal className="size-4" aria-hidden />
        فلاتر
      </button>
    </div>
  )
}
