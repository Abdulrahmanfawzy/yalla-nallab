"use client"

import { Check } from "lucide-react"

import { cn } from "@/lib/utils"
import { Chip, Field, controlClass } from "./fields"
import { FormSelect, NumberField } from "./form-controls"
import { DAYS, HOUR_OPTIONS, SLOT_OPTIONS, type Draft } from "./draft"

export function StepSchedule({ draft, patch }: { draft: Draft; patch: (p: Partial<Draft>) => void }) {
  const toggleDay = (v: number) =>
    patch({ workingDays: draft.workingDays.includes(v) ? draft.workingDays.filter((d) => d !== v) : [...draft.workingDays, v] })

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-label-lg font-semibold">المواعيد والأسعار</h2>

      <div className="flex flex-col gap-3">
        <span className="text-label-sm text-muted-foreground">أيام العمل</span>
        <div className="flex flex-wrap gap-3">
          {DAYS.map((d) => (
            <Chip key={d.value} active={draft.workingDays.includes(d.value)} onClick={() => toggleDay(d.value)}>
              {d.label}
            </Chip>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Field label="من الساعة">
          <FormSelect compact ariaLabel="من الساعة" value={draft.opensAt} options={HOUR_OPTIONS} onValueChange={(v) => patch({ opensAt: v })} />
        </Field>
        <Field label="إلى الساعة">
          <FormSelect compact ariaLabel="إلى الساعة" value={draft.closesAt} options={HOUR_OPTIONS.filter((h) => h.value > draft.opensAt)} onValueChange={(v) => patch({ closesAt: v })} />
        </Field>
        <Field label="مدة الحجز">
          <FormSelect ariaLabel="مدة الحجز" value={draft.slotMinutes} options={SLOT_OPTIONS} onValueChange={(v) => patch({ slotMinutes: v })} />
        </Field>

        <Field label="سعر الساعة (ج)">
          <NumberField
            className={controlClass}
            value={draft.price} onValueChange={(v) => patch({ price: v })}
          />
          {draft.price !== "" && !(Number(draft.price) > 0) && (
            <span role="alert" className="text-label-sm text-red-400">السعر لازم يكون أكبر من صفر.</span>
          )}
        </Field>
        <Field label="ساعة الذروة">
          <FormSelect
            compact
            ariaLabel="ساعة الذروة"
            value={draft.peakHour}
            options={HOUR_OPTIONS.filter((h) => h.value >= draft.opensAt && (!draft.closesAt || h.value < draft.closesAt))}
            onValueChange={(v) => patch({ peakHour: v })}
          />
        </Field>
        <Field label="سعر الساعة وقت الذروة (ج)">
          <NumberField
            className={controlClass}
            value={draft.peakPrice} onValueChange={(v) => patch({ peakPrice: v })}
          />
          {draft.peakPrice !== "" && !(Number(draft.peakPrice) > 0) && (
            <span role="alert" className="text-label-sm text-red-400">السعر لازم يكون أكبر من صفر.</span>
          )}
          {Number(draft.price) > 0 && Number(draft.peakPrice) > 0 && Number(draft.peakPrice) <= Number(draft.price) && (
            <span role="alert" className="text-label-sm text-red-400">سعر الذروة لازم يكون أكبر من سعر الساعة.</span>
          )}
        </Field>
      </div>

      <button
        type="button"
        role="checkbox"
        aria-checked={draft.autoAccept}
        onClick={() => patch({ autoAccept: !draft.autoAccept })}
        className="flex items-center gap-3 self-start text-label-sm"
      >
        <span className={cn("flex size-5 items-center justify-center rounded-md border", draft.autoAccept ? "border-lime bg-lime text-ink-strong" : "border-surface-4")}>
          {draft.autoAccept && <Check className="size-4" />}
        </span>
        قبول الحجز تلقائياً بدون موافقة يدوية
      </button>
    </div>
  )
}
