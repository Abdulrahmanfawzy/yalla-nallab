"use client"

import { TriangleAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import type { Venue } from "../types"

type DeleteDialogProps = {
  venue: Venue | null
  onOpenChange: (open: boolean) => void
  onConfirm: (venue: Venue) => void
}

export function DeleteDialog({
  venue,
  onOpenChange,
  onConfirm,
}: DeleteDialogProps) {
  return (
    <Dialog open={venue !== null} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-danger-deep/60 text-red-300">
              <TriangleAlert className="size-5" />
            </div>
            <div className="space-y-1">
              <DialogTitle className="text-heading-7">حذف الملعب</DialogTitle>
              <DialogDescription>
                هل أنت متأكد من حذف{venue ? ` "${venue.name}"` : " هذا الملعب"}؟
                لا يمكن التراجع عن هذا الإجراء بعد الحذف.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="flex gap-2 pt-2">
          <Button
            variant="destructive"
            className="bg-danger text-white hover:bg-danger/90"
            onClick={() => venue && onConfirm(venue)}
          >
            تأكيد الحذف
          </Button>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            إلغاء
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}