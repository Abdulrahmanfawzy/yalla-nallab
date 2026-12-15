"use client"

import { CircleX, EllipsisVertical, Eye, Pencil } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type RowActionsProps = {
  onView?: () => void
  onEdit?: () => void
  onDelete?: () => void
}

const itemClass =
  "h-[38px] gap-[10px] rounded-none px-[14px] py-2 text-label-sm focus:bg-line-strong"

export function RowActions({ onView, onEdit, onDelete }: RowActionsProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="الإجراءات"
            className="bg-background/60 hover:bg-background"
          />
        }
      >
        <EllipsisVertical />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="w-[166px] gap-px rounded-lg bg-background p-0 shadow-[0_4px_14px_rgba(35,139,120,0.3)] ring-0"
      >
        <DropdownMenuItem onClick={onView} className={itemClass}>
          <Eye className="size-4 text-lime" />
          عرض التفاصيل
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onEdit} className={itemClass}>
          <Pencil className="size-4" />
          تعديل بيانات الرياضة
        </DropdownMenuItem>
        <DropdownMenuItem
          variant="destructive"
          onClick={onDelete}
          className={itemClass}
        >
          <CircleX className="size-4" />
          حذف الرياضة
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}