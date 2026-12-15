import { Download, Plus, SlidersHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"

export function OffersHeader() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-heading-6 text-ink-strong">مرحباً بك في يلا نلعب</h1>
        <p className="mt-1 text-sm text-ink-soft">العروض و الخصومات</p>
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="secondary"
          className="h-11 gap-2 rounded-lg bg-button-secondary px-5 text-button-sm text-button-secondary-foreground hover:bg-button-secondary-hover"
        >
          <SlidersHorizontal className="size-4" />
          فلتر
        </Button>
        <Button className="h-11 gap-2 rounded-lg bg-button-primary px-5 text-button-sm text-button-primary-foreground hover:bg-button-primary-hover">
          <Plus className="size-4" />
          إضافة عرض جديد
        </Button>
        <Button
          variant="outline"
          className="h-11 gap-2 rounded-lg border-line-brand bg-transparent px-5 text-button-sm text-brand-bright hover:bg-brand-subtle"
        >
          <Download className="size-4" />
          تصدير البيانات
        </Button>
      </div>
    </div>
  )
}