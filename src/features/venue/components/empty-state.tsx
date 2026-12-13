"use client"

import { usePathname, useRouter } from "next/navigation"
import { RotateCcw, SearchX } from "lucide-react"
import { Button } from "@/components/ui/button"

export function EmptyState() {
  const router = useRouter()
  const pathname = usePathname()

  return (
    <div className="flex flex-col items-center gap-3 py-16 text-center">
      <div className="flex size-12 items-center justify-center rounded-full bg-brand-deep text-brand-bright">
        <SearchX className="size-6" />
      </div>
      <h3 className="text-heading-7">لا توجد ملاعب مطابقة لمعايير البحث</h3>
      <p className="max-w-sm text-label-md text-muted-foreground">
        لم نتمكن من العثور على ملاعب تطابق عبارة البحث أو الفلاتر المحددة. جرب
        تعديل البحث أو مسح كافة الملاعب.
      </p>
      <Button onClick={() => router.replace(pathname)}>
        <RotateCcw />
        إعادة ضبط البحث والفلاتر
      </Button>
    </div>
  )
}