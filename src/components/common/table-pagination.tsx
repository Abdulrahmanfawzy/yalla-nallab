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
  pageSizeOptions?: number[]
}

export function TablePagination({ total, page, pageSize, pageSizeOptions = [5, 10, 20] }: Props) {
  const { setParams } = useUrlParams()
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)

  const goTo = (p: number) => setParams({ page: p === 1 ? null : String(p) })

  return (
    <div className="flex h-8 items-center justify-between">
      {/* الأزرار: أول عنصر => يمين في RTL */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          disabled={page <= 1}
          onClick={() => goTo(page - 1)}
          className="h-8 w-[67px] rounded-lg border-line bg-surface-2 text-label-sm text-ink-soft"
        >
          <ChevronRight className="size-4" />
          السابق
        </Button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <Button
            key={p}
            variant="outline"
            onClick={() => goTo(p)}
            aria-current={p === page ? "page" : undefined}
            className={cn(
              "size-8 rounded-lg border-line bg-surface-2 p-0 text-label-sm text-ink",
              p === page && "border-brand bg-brand text-ink-strong hover:bg-brand-hover"
            )}
          >
            {p}
          </Button>
        ))}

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

      <div className="flex items-center gap-3 text-label-md text-ink-soft">
        <span>عدد الصفوف المعروضة:</span>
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
