"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Plus, Search } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { useUrlParams } from "@/hooks/use-url-params"
import { cn } from "@/lib/utils"
import { statusOptions, type CourtFilters } from "../types"

const selectClass =
  "h-11 rounded-[14px] border border-surface-4 bg-surface-2 px-4 text-label-sm outline-none focus-visible:border-ring"

export function PitchesToolbar({ sports }: { sports: CourtFilters["sports"] }) {
  const { searchParams, setParams } = useUrlParams()
  const urlSearch = searchParams.get("search") ?? ""
  const [search, setSearch] = useState(urlSearch)

  // debounce للبحث بالاسم
  useEffect(() => {
    if (search === urlSearch) return
    const t = setTimeout(() => setParams({ search, page: null }), 400)
    return () => clearTimeout(t)
  }, [search, urlSearch, setParams])

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-surface-4 pb-5">
      <div className="flex items-center gap-3">
        <select
          aria-label="الحالة"
          className={selectClass}
          value={searchParams.get("status") ?? "all"}
          onChange={(e) => setParams({ status: e.target.value === "all" ? null : e.target.value, page: null })}
        >
          {statusOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <select
          aria-label="الرياضة"
          className={selectClass}
          value={searchParams.get("sport_id") ?? ""}
          onChange={(e) => setParams({ sport_id: e.target.value, page: null })}
        >
          <option value="">كل الرياضات</option>
          {sports.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-3">
        <label className="flex h-11 items-center gap-2 rounded-[14px] border border-surface-4 bg-surface-2 px-4">
          <Search className="size-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث باسم الملعب"
            className="w-44 bg-transparent text-label-sm outline-none placeholder:text-muted-foreground"
          />
        </label>
        <Link
          href="/owner/pitches/new"
          className={cn(buttonVariants(), "h-11 gap-2 rounded-[14px] bg-brand px-6 text-ink-strong hover:bg-brand/90")}
        >
          <Plus className="size-4" />
          إضافة ملعب
        </Link>
      </div>
    </div>
  )
}
