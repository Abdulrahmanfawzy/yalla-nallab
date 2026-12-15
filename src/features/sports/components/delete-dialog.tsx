"use client"

import { TriangleAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import type { Sport } from "../types"

type DeleteDialogProps = {
  sport: Sport | null
  onOpenChange: (open: boolean) => void
  onConfirm: (sport: Sport) => void
}

export function DeleteDialog({
  sport,
  onOpenChange,
  onConfirm,
}: DeleteDialogProps) {
  return (
    <Dialog open={sport !== null} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="gap-4 rounded-xl bg-background p-4 sm:max-w-[424px]"
      >
        <div className="flex items-start justify-between gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-red-600 text-white">
                <TriangleAlert className="size-5" />
            </div>
          <div className="space-y-2">
            <DialogTitle className="text-label-lg">
              حذف رياضة{sport ? ` ${sport.name}` : ""}
            </DialogTitle>
            <DialogDescription>
              هل أنت متأكد من حذف هذه الرياضة؟ لن يتمكن المستخدمون من حجز
              الملاعب الخاصة بها بعد الحذف.
            </DialogDescription>
          </div>
          
        </div>

        <div className="flex justify-end gap-2">
          <Button
            className="bg-red-600 text-white hover:bg-red-600/90"
            onClick={() => sport && onConfirm(sport)}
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