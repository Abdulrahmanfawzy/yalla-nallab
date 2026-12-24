"use client"

import { Button } from "@/components/ui/button"

function ReviewCard({ label, value, onEdit }: { label: string; value: string; onEdit: () => void }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-[14px] border border-surface-4 bg-surface-3 px-4 py-4 sm:px-6 sm:py-5">
      <div className="flex min-w-0 flex-col gap-2 break-words">
        <span className="text-label-xs text-muted-foreground">{label}</span>
        <span className="text-label-md">{value}</span>
      </div>
      <Button type="button" variant="ghost" onClick={onEdit}>تعديل</Button>
    </div>
  )
}

type Props = {
  basic: string
  images: string
  schedule: string
  onEdit: (step: number) => void
}

export function StepReview({ basic, images, schedule, onEdit }: Props) {
  return (
    <div className="flex flex-col gap-6">
      <ReviewCard label="البيانات الأساسية" value={basic} onEdit={() => onEdit(1)} />
      <ReviewCard label="الصور" value={images} onEdit={() => onEdit(2)} />
      <ReviewCard label="المواعيد والسعر" value={schedule} onEdit={() => onEdit(3)} />
      <div className="rounded-[14px] border border-yellow-600/40 bg-yellow-600/10 px-6 py-6 text-label-sm text-yellow-400">
        بعد الإرسال، الإدارة هتراجع الملعب قبل ما يظهر للاعبين.
      </div>
    </div>
  )
}
