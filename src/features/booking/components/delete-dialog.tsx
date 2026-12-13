"use client"

import { TriangleAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import type { Booking } from "../types"

type DeleteDialogProps = {
  booking: Booking | null
  onOpenChange: (open: boolean) => void
  onConfirm: (booking: Booking) => void
}

export function DeleteDialog({
  booking,
  onOpenChange,
  onConfirm,
}: DeleteDialogProps) {
  return (
    <Dialog open={booking !== null} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="gap-4 rounded-xl bg-background p-4 sm:max-w-[424px]"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-red-600 text-white">
            <TriangleAlert className="size-5" />
          </div>
          <div className="space-y-2">
            <DialogTitle className="text-label-lg">حذف الحجز</DialogTitle>
            <DialogDescription>
              هل أنت متأكد من حذف هذا الحجز؟ لن يتمكن المستخدم من استكمال
              الحجز بعد الحذف.
            </DialogDescription>
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <Button
            className="bg-red-600 text-white hover:bg-red-600/90"
            onClick={() => booking && onConfirm(booking)}
          >
            تأكيد الحذف
          </Button>
          <Button
            variant="outline"
            className="border-line-strong bg-surface-3"
            onClick={() => onOpenChange(false)}
          >
            رجوع
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}