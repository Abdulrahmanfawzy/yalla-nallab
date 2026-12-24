"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useUrlParams } from "@/hooks/use-url-params"
import { cn } from "@/lib/utils"

type Props = {
  total: number
  page: number
  pageSize: number
  pageSizeOptions: number[]
}

/** 1 2 3 ... 80  |  1 ... 39 40 41 ... 80  |  1 ... 78 79 80 */
function getPageItems(page: number, totalPages: number): (number | "dots")[] {
  if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1)
  if (page <= 3) return [1, 2, 3, "dots", totalPages]
  if (page >= totalPages - 2) return [1, "dots", totalPages - 2, totalPages - 1, totalPages]
  return [1, "dots", page - 1, page, page + 1, "dots", totalPages]
}

export function PitchesPagination({ total, page, pageSize, pageSizeOptions }: Props) {
  const { setParams } = useUrlParams()
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)

  const goTo = (p: number) => setParams({ page: p === 1 ? null : String(p) })

  return (
    <div className="flex flex-col items-center gap-4 lg:flex-row lg:justify-between">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button
          variant="outline"
          disabled={page <= 1}
          onClick={() => goTo(page - 1)}
          className="h-8 w-[67px] rounded-lg border-line bg-surface-2 text-label-sm text-ink-soft"
        >
          <ChevronRight className="size-4" />
          السابق
        </Button>

        {getPageItems(page, totalPages).map((item, i) =>
          item === "dots" ? (
            <span key={`dots-${i}`} className="px-1 text-label-sm text-ink-soft">
              ...
            </span>
          ) : (
            <Button
              key={item}
              variant="outline"
              onClick={() => goTo(item)}
              aria-current={item === page ? "page" : undefined}
              className={cn(
                "h-8 min-w-8 rounded-lg border-line bg-surface-2 px-2 text-label-sm text-ink",
                item === page && "border-brand bg-brand text-ink-strong hover:bg-brand-hover"
              )}
            >
              {item}
            </Button>
          )
        )}

        <Button
          variant="outline"
          disabled={page >= totalPages}
          onClick={() => goTo(page + 1)}
          className="h-8 w-[70px] rounded-lg border-line bg-surface-2 text-label-sm text-ink"
        >
          التالي
          <ChevronLeft className="size-4" />
        </Button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 text-label-sm text-ink-soft lg:text-label-md">
        <span>عدد الملاعب في الصفحة:</span>
        <Select
          value={String(pageSize)}
          onValueChange={(v) => v && setParams({ pageSize: v, page: null })}
        >
          <SelectTrigger className="h-8 w-[72px] rounded-lg border-line bg-surface-2">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {pageSizeOptions.map((o) => (
              <SelectItem key={o} value={String(o)}>
                {o}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span>
          عرض {from} - {to} من {total}
        </span>
      </div>
    </div>
  )
}
