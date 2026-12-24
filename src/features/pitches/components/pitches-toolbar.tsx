"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Plus, Search } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { useUrlParams } from "@/hooks/use-url-params"
import { cn } from "@/lib/utils"
import type { CourtFilters } from "../types"
import { SportFilter } from "./sport-filter"

export function PitchesToolbar({ sports }: { sports: CourtFilters["sports"] }) {
  const { searchParams, setParams } = useUrlParams()
  const urlSearch = searchParams.get("search") ?? ""
  const [search, setSearch] = useState(urlSearch)


  useEffect(() => {
    if (search === urlSearch) return
    const t = setTimeout(() => setParams({ search, page: null }), 400)
    return () => clearTimeout(t)
  }, [search, urlSearch, setParams])

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-surface-4 pb-5">
      <SportFilter sports={sports} />

      <div className="flex w-full items-center gap-3 sm:w-auto">
        <label className="flex h-11 min-w-0 flex-1 items-center gap-2 rounded-[14px] border border-surface-4 bg-surface-2 px-4">
          <Search className="size-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث باسم الملعب"
            className="w-full min-w-0 bg-transparent sm:w-44 text-label-sm outline-none placeholder:text-muted-foreground"
          />
        </label>
        <Link
          href="/owner/pitches/new"
          className={cn(buttonVariants(), "h-11 shrink-0 gap-2 rounded-[14px] bg-brand px-4 sm:px-6 text-ink-strong hover:bg-brand/90")}
        >
          <Plus className="size-4" />
          إضافة ملعب
        </Link>
      </div>
    </div>
  )
}
