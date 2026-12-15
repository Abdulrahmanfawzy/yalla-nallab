"use client"

import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SheetClose, SheetTitle } from "@/components/ui/sheet"

const base =
  "data-[side=left]:inset-y-auto data-[side=left]:top-0 data-[side=left]:h-auto data-[side=left]:max-h-screen max-w-full gap-6 overflow-y-auto rounded-xl border border-line-strong bg-background px-4 py-6"

export const formPanelClass = `${base} data-[side=left]:w-[559px] data-[side=left]:sm:max-w-[559px]`
export const detailsPanelClass = `${base} data-[side=left]:w-[546px] data-[side=left]:sm:max-w-[546px]`

export function PanelHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between">
      <SheetTitle className="text-heading-6">{title}</SheetTitle>
      <SheetClose
        render={
          <Button
            variant="outline"
            size="icon"
            className="size-8 rounded-[8px] border-line-strong bg-surface-3"
          />
        }
      >
        <X />
        <span className="sr-only">إغلاق</span>
      </SheetClose>
    </div>
  )
}