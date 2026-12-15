"use client"

import { useState } from "react"
import { FolderOutput, Plus } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { createSport } from "../actions"
import { FormDialog } from "./form-dialog"

export function PageActions() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="flex items-center gap-2 py-2">
        <Button 
          onClick={() => setOpen(true)}
          className="flex w-50 h-12 rounded-[14px] p-2.5 items-center justify-center"
        >
          <Plus />
          إضافة رياضة جديدة
        </Button>
        <Button 
           variant="outline"
          className="flex w-52.5 h-12 rounded-[14px] p-2.5 border-[0.8px] border-brand text-brand items-center justify-center"
        >
          <FolderOutput />
          تصدير البيانات
        </Button>
      </div>

      <FormDialog
        open={open}
        sport={null}
        onOpenChange={setOpen}
        onSubmit={async (values) => {
          await createSport(values)
          toast.success("تم إضافة الرياضة")
          setOpen(false)
        }}
      />
    </>
  )
}