"use client"

import { useRouter, usePathname, useSearchParams } from "next/navigation"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { pageSizeOptions } from "../filters"

type PaginationProps = {
  page: number
  pageSize: number
  totalPages: number
  total: number
  from: number
  to: number
}

export function Pagination({
  page,
  pageSize,
  totalPages,
  total,
  from,
  to,
}: PaginationProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  function update(changes: Record<string, string>) {
    const params = new URLSearchParams(searchParams.toString())
    for (const [k, v] of Object.entries(changes)) params.set(k, v)
    router.replace(`${pathname}?${params.toString()}`)
  }

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    
    <div className="flex flex-wrap items-center justify-between gap-4 text-label-md text-muted-foreground">
      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="sm"
          disabled={page <= 1}
          onClick={() => update({ page: String(page - 1) })}
        >
          <ChevronRight />
          السابق
        </Button>
        {pages.map((p) => (
          <Button
            key={p}
            size="icon-sm"
            variant={p === page ? "default" : "outline"}
            onClick={() => update({ page: String(p) })}
          >
            {p}
          </Button>
        ))}
        <Button
          variant="outline"
          size="sm"
          disabled={page >= totalPages}
          onClick={() => update({ page: String(page + 1) })}
        >
          التالي
          <ChevronLeft />
        </Button>
      </div>
      <div className="flex items-center gap-3">
        <label className="flex items-center gap-2">
          عدد الصفوف المعروضة:
          <select
            value={pageSize}
            onChange={(e) => update({ size: e.target.value, page: "1" })}
            className="h-8 rounded-lg border border-input bg-input px-2 text-foreground outline-none"
          >
            {pageSizeOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <span>
          عرض {from} - {to} من {total}
        </span>
      </div>

      
    </div>
  )
}