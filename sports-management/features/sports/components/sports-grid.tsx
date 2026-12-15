"use client"

import { useState } from "react"
import { toast } from "sonner"
import { deleteSport, updateSport } from "../actions"
import type { Sport } from "../types"
import { DeleteDialog } from "./delete-dialog"
import { DetailsSheet } from "./details-sheet"
import { FormDialog } from "./form-dialog"
import { SportCard } from "./sport-card"

export function SportsGrid({ sports }: { sports: Sport[] }) {
  const [selected, setSelected] = useState<Sport | null>(null)
  const [editing, setEditing] = useState<Sport | null>(null)
  const [deleting, setDeleting] = useState<Sport | null>(null)

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {sports.map((sport) => (
          <SportCard
            key={sport.id}
            sport={sport}
            onView={() => setSelected(sport)}
            onEdit={() => setEditing(sport)}
            onDelete={() => setDeleting(sport)}
          />
        ))}
      </div>

      <DetailsSheet
        sport={selected}
        onOpenChange={(open) => {
          if (!open) setSelected(null)
        }}
      />

      <FormDialog
        open={editing !== null}
        sport={editing}
        onOpenChange={(open) => {
          if (!open) setEditing(null)
        }}
        onSubmit={async (values) => {
          if (!editing) return
          await updateSport(editing.id, values)
          toast.success("تم حفظ تعديلات الرياضة")
          setEditing(null)
        }}
      />

      <DeleteDialog
        sport={deleting}
        onOpenChange={(open) => {
          if (!open) setDeleting(null)
        }}
        onConfirm={async (s) => {
          await deleteSport(s.id)
          toast.success(`تم حذف ${s.name}`)
          setDeleting(null)
        }}
      />
    </>
  )
}