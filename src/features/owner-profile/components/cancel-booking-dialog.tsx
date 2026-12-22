"use client"

import { Dialog } from "./dialog"



type CancelBookingDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
}

export function CancelBookingDialog({
  open,
  onOpenChange,
  onConfirm,
}: CancelBookingDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} title="إلغاء الحجز">
      <div className="flex flex-col items-center gap-6 py-4">
        <p className="text-base font-bold text-ink">هل تريد الغاء الحجز ؟</p>
        <button
          type="button"
          onClick={onConfirm}
          className="h-10 min-w-32 rounded-lg bg-primary px-6 text-sm font-semibold text-ink transition-colors hover:bg-brand-hover"
        >
          الغاء الحجز
        </button>
      </div>
    </Dialog>
  )
}