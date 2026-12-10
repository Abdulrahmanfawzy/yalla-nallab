"use client"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import type { Match } from "../types"

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  match?: Match
}

export function DeleteMatchDialog({ open, onOpenChange, match }: Props) {
  const handleDelete = () => {
    // TODO: هنا هنبعت طلب الحذف للـ API لما تقوليلي شكله
    console.log("delete match", match?.id)
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent dir="rtl" className="border-line bg-surface-2 text-ink">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-start">حذف المباراة</AlertDialogTitle>
          <AlertDialogDescription className="text-start text-ink-soft">
            هل أنت متأكد من حذف المباراة {match?.teamOrMatch}؟ لا يمكن التراجع عن هذا الإجراء.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="sm:justify-start">
          <AlertDialogAction onClick={handleDelete} className="bg-red-500 text-white hover:bg-red-600">
            حذف
          </AlertDialogAction>
          <AlertDialogCancel className="border-line-brand bg-transparent">إلغاء</AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}