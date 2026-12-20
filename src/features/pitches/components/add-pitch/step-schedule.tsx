"use client"

import { Check } from "lucide-react"

import { cn } from "@/lib/utils"
import { Chip, Field, controlClass } from "./fields"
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
          <select className={controlClass} value={draft.opensAt} onChange={(e) => patch({ opensAt: e.target.value })}>
            <option value="">اختر</option>
            {HOUR_OPTIONS.map((h) => (
              <option key={h.value} value={h.value}>{h.label}</option>
            ))}
          </select>
        </Field>
        <Field label="إلى الساعة">
          <select className={controlClass} value={draft.closesAt} onChange={(e) => patch({ closesAt: e.target.value })}>
            <option value="">اختر</option>
            {HOUR_OPTIONS.filter((h) => h.value > draft.opensAt).map((h) => (
              <option key={h.value} value={h.value}>{h.label}</option>
            ))}
          </select>
        </Field>
        <Field label="مدة الحجز">
          <select className={controlClass} value={draft.slotMinutes} onChange={(e) => patch({ slotMinutes: e.target.value })}>
            {SLOT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </Field>

        <Field label="سعر الساعة (ج)">
          <input
            type="number" min={0} inputMode="numeric" className={controlClass}
            value={draft.price} onChange={(e) => patch({ price: e.target.value })}
          />
        </Field>
        <Field label="سعر الساعة وقت الذروة (ج)">
          <input
            type="number" min={0} inputMode="numeric" className={controlClass}
            value={draft.peakPrice} onChange={(e) => patch({ peakPrice: e.target.value })}
          />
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
