import { SlidersHorizontal } from "lucide-react"

import { UrlSearchInput } from "@/components/common/url-search-input"
import { Button } from "@/components/ui/button"

export function TableToolbar() {
  return (
    <div className="flex items-center gap-3">
      <UrlSearchInput placeholder="ابحث باسم الملعب أو الحالة..." />
      <Button
        variant="secondary"
        className="h-14 gap-2 rounded-xl bg-button-secondary px-5 text-button-sm text-button-secondary-foreground hover:bg-button-secondary-hover"
      >
        <SlidersHorizontal className="size-4" />
        فلاتر
      </Button>
    </div>
  )
}