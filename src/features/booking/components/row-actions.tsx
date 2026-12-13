"use client"

import { CircleX, EllipsisVertical, Eye, Pencil } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type RowActionsProps = {
  onView?: () => void
  onEdit?: () => void
  onDelete?: () => void
}

export function RowActions({ onView, onEdit, onDelete }: RowActionsProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="icon-sm" aria-label="الإجراءات" />
        }
      >
        <EllipsisVertical />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="w-41.5 gap-px bg-background p-0 shadow-[0_4px_14px_rgba(35,139,120,0.3)] ring-0"
      >
        <DropdownMenuItem
          onClick={onView}
          className="h-9.5 gap-2.5  px-3.5 py-2 text-label-sm focus:bg-line-strong"
        >
          <Eye className="size-4 text-lime" />
          عرض التفاصيل
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={onEdit}
          className="h-9.5 gap-2.5  px-3.5 py-2 text-label-sm focus:bg-line-strong"
        >
          <Pencil className="size-4" />
          تعديل بيانات الحجز
        </DropdownMenuItem>

        <DropdownMenuItem
          variant="destructive"
          onClick={onDelete}
          className="h-9.5 gap-2.5  px-3.5 py-2 text-label-sm focus:bg-line-strong"
        >
          <CircleX className="size-4" />
          حذف الحجز
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}