"use client"

import { useState } from "react"
import { FolderOutput, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FormDialog } from "./form-dialog"
import { toast } from "sonner"
import { createVenue } from "../actions"

export function PageActions() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="flex gap-2">
        <Button onClick={() => setOpen(true)}>
          <Plus />
          إضافة ملعب
        </Button>
        <Button variant="outline">
          <FolderOutput />
          تصدير البيانات
        </Button>
      </div>

      <FormDialog
        open={open}
        venue={null}
        onOpenChange={setOpen}
        onSubmit={async (values) => {
          await createVenue(values)
          toast.success("تم إضافة الملعب")
          setOpen(false)
        }}
      />
    </>
  )
}