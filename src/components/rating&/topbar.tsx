<<<<<<< HEAD
"use client"

import { usePathname } from "next/navigation"
import { Bell, Search, ChevronDown } from "lucide-react"

const pages: Record<string, { section: string; title: string }> = {
  "/ratings": { section: "إدارة المحتوى و التفاعل", title: "التقييمات و البلاغات" },
  "/offers": { section: "إدارة المحتوى و التفاعل", title: "العروض و الخصومات" },
}

export function Topbar() {
  const pathname = usePathname()
  const page = pages[pathname] ?? { section: "", title: "" }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-surface-2/60 px-6 py-4">
      <div>
        {page.section && (
          <p className="text-xs text-ink-soft">
            {page.section} / {page.title}
          </p>
        )}
        <h1 className="mt-1 text-base font-bold">{page.title}</h1>
=======
import { Bell, Search, ChevronDown } from "lucide-react"

export function Topbar() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-surface-2/60 px-6 py-4">
      <div>
        <p className="text-xs text-ink-soft">إدارة المحتوى و التفاعل / التقييمات و البلاغات</p>
        <h1 className="mt-1 text-base font-bold">التقييمات و البلاغات</h1>
>>>>>>> b40a752f314c671bd7250d2b2db6d457c3dba0b7
      </div>

      <div className="flex items-center gap-3">
        <div className="relative w-72 max-w-full">
          <Search className="absolute start-3 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
          <input
            placeholder="ابحث عن في المنصة ..."
            className="w-full rounded-lg border border-line bg-surface-3 py-2 ps-9 pe-3 text-sm placeholder:text-ink-soft focus:outline-none focus:ring-1 focus:ring-brand"
          />
        </div>

        <button className="rounded-lg border border-line bg-surface-3 p-2.5" aria-label="الإشعارات">
          <Bell className="size-4" />
        </button>

        <button className="flex items-center gap-3 rounded-lg border border-line bg-surface-3 py-1.5 ps-2 pe-3">
          <span className="flex size-8 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">ر</span>
          <span className="text-start leading-tight">
            <span className="block text-sm">رنية عصام</span>
            <span className="block text-[11px] text-ink-soft">المدير الرئيسي</span>
          </span>
          <ChevronDown className="size-4 text-ink-soft" />
        </button>
      </div>
    </div>
  )
}