import { Search } from "lucide-react"

export function HeaderSearch() {
  return (
    <label className="hidden h-11.25 w-full max-w-102.25 items-center gap-2 rounded-lg border-[1.5px] border-line-strong bg-card px-3 text-ink-soft transition-colors focus-within:border-line-brand md:flex">
      <Search className="size-4 shrink-0" aria-hidden />
      <span className="sr-only">بحث عام في المنصة</span>
      <input
        type="search"
        placeholder="بحث عام في المنصة ..."
        className="min-w-0 flex-1 bg-transparent text-base text-ink outline-hidden placeholder:text-ink-soft"
      />
    </label>
  )
}
