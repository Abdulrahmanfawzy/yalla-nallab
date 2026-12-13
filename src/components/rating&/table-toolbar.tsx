import { Search, SlidersHorizontal } from "lucide-react"

export function TableToolbar() {
  return (
    <div className="mb-4 flex items-center gap-3">
      <div className="relative flex-1">
        <Search className="absolute start-3 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
        <input
          placeholder="ابحث باسم الملعب أو الحالة..."
          className="w-full rounded-lg border border-line bg-surface-3 py-2.5 ps-9 pe-3 text-sm placeholder:text-ink-soft focus:outline-none focus:ring-1 focus:ring-brand"
        />
      </div>
      <button className="flex items-center gap-2 rounded-lg border border-line bg-surface-3 px-4 py-2.5 text-sm hover:bg-surface-4">
        <SlidersHorizontal className="size-4" /> فلاتر
      </button>
    </div>
  )
}