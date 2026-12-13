"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { Match } from "../types"

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  match?: Match
}

// ستايل مشترك للـ inputs والـ select عشان منكررش الكلاسات
const fieldClass = "h-11 rounded-xl border-line bg-surface-2 text-sm text-ink"

// مكوّن صغير بيلف الـ Label + الحقل، عشان نتجنب التكرار
function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor} className="text-sm text-ink-soft">
        {label}
      </Label>
      {children}
    </div>
  )
}

export function EditMatchDialog({ open, onOpenChange, match }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
<DialogContent
  dir="rtl"
  className="h-[640px] w-[559px] max-w-[calc(100%-2rem)] sm:max-w-[559px] overflow-y-auto border-line bg-surface-2 p-6 text-ink"
>
        <DialogHeader>
          <DialogTitle className="text-start text-lg">تعديل البيانات</DialogTitle>
        </DialogHeader>

        {/* الفورم في مكوّن منفصل عشان الـ state يتعمل من أول وجديد مع كل مباراة */}
        {match && <EditMatchForm match={match} onClose={() => onOpenChange(false)} />}
      </DialogContent>
    </Dialog>
  )
}

function EditMatchForm({ match, onClose }: { match: Match; onClose: () => void }) {
  // القيم الابتدائية من بيانات المباراة اللي عندنا فعلاً، والباقي فاضي
  const [form, setForm] = useState({
    name: match.teamOrMatch,
    sport: match.sport,
    matchType: "",
    date: "",
    startTime: "",
    endTime: "",
    venuesCount: "",
    playersCount: "",
  })

  // دالة واحدة لتحديث أي حقل بالاسم بدل ما نكتب setState لكل حقل
  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: هنا هنبعت الـ form للـ API لما تقولي شكله
    console.log("edit match", match.id, form)
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Field label="اسم المباراة *" htmlFor="name">
        <Input id="name" required value={form.name} onChange={update("name")} className={fieldClass} />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="الرياضة" htmlFor="sport">
          <select id="sport" value={form.sport} onChange={update("sport")} className={`${fieldClass} w-full border px-3`}>
            <option value={form.sport}>{form.sport}</option>
          </select>
        </Field>
        <Field label="نوع المباراة" htmlFor="matchType">
          <select id="matchType" value={form.matchType} onChange={update("matchType")} className={`${fieldClass} w-full border px-3`}>
            <option value="">اختر...</option>
          </select>
        </Field>
      </div>

      <Field label="تاريخ المباراة" htmlFor="date">
        <Input id="date" type="date" value={form.date} onChange={update("date")} className={fieldClass} />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="وقت البداية" htmlFor="startTime">
          <Input id="startTime" type="time" value={form.startTime} onChange={update("startTime")} className={fieldClass} />
        </Field>
        <Field label="وقت النهاية" htmlFor="endTime">
          <Input id="endTime" type="time" value={form.endTime} onChange={update("endTime")} className={fieldClass} />
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Field label="عدد الأماكن المتاحة" htmlFor="venuesCount">
          <Input id="venuesCount" type="number" min={0} value={form.venuesCount} onChange={update("venuesCount")} className={fieldClass} />
        </Field>
        <Field label="عدد اللاعبين المطلوب" htmlFor="playersCount">
          <Input id="playersCount" type="number" min={0} value={form.playersCount} onChange={update("playersCount")} className={fieldClass} />
        </Field>
      </div>

      <div className="flex items-center justify-start gap-3 pt-2">
        <Button type="submit" className="h-11 rounded-xl px-8">
          حفظ المتغيرات
        </Button>
        <Button type="button" variant="outline" onClick={onClose} className="h-11 rounded-xl border-line-brand px-8">
          إلغاء
        </Button>
      </div>
    </form>
  )
}