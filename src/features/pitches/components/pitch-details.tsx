"use client"

import Link from "next/link"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import type { Amenity, OwnerCourtDetails } from "../types"
import { DAYS, SLOT_OPTIONS } from "./add-pitch/draft"
import { Field, controlClass } from "./add-pitch/fields"
import { amenityName } from "./add-pitch/step-basic"

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const [editing, setEditing] = useState(false)

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex flex-col gap-6 rounded-[14px] border border-surface-4 bg-surface p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-label-lg font-semibold">{title}</h2>
        <Button
          type="button"
          variant="outline"
          className="h-10 rounded-[14px] px-6"
          onClick={(e) => {
           
            if (editing) e.currentTarget.form?.reset()
            setEditing(!editing)
          }}
        >
          {editing ? "إلغاء" : "تعديل"}
        </Button>
      </div>

      <fieldset disabled={!editing} className="flex min-w-0 flex-col gap-6">
        {children}
      </fieldset>

      {editing && (
       
        <Button type="submit" disabled className="h-11 self-start rounded-[14px] bg-brand px-10 text-ink-strong">
          حفظ التغييرات (قريباً)
        </Button>
      )}
    </form>
  )
}

function TextField({ label, value, type = "text" }: { label: string; value: string | number; type?: string }) {
  return (
    <Field label={label}>
      <input type={type} className={controlClass} defaultValue={value} />
    </Field>
  )
}

function Check({ label, checked }: { label: string; checked: boolean }) {
  return (
    <label className="flex items-center gap-2 text-label-sm">
      <input type="checkbox" className="size-5 accent-lime" defaultChecked={checked} />
      {label}
    </label>
  )
}

function Pill({ label, checked }: { label: string; checked: boolean }) {
  return (
    <label className="cursor-pointer">
      <input type="checkbox" className="peer sr-only" defaultChecked={checked} />
      <span className="flex h-11 items-center rounded-full border border-surface-4 bg-surface-3 px-5 text-label-sm transition-colors peer-checked:border-brand peer-checked:bg-brand/15 peer-checked:text-brand peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-disabled:cursor-default">
        {label}
      </span>
    </label>
  )
}

const dayName = (value: number) => DAYS.find((d) => d.value === value)?.label ?? ""
const time = (value: string) => value.slice(0, 5) // "08:00:00" -> "08:00"

type Props = { court: OwnerCourtDetails; amenities: Amenity[]; coverUrl: string | null }

export function PitchDetails({ court, amenities, coverUrl }: Props) {
  const { venue, schedule } = court
  const selected = new Set(court.amenities.map((a) => a.id))
  const openDays = schedule.operating_hours.filter((h) => !h.is_closed)
  const sameHours = openDays.every(
    (h) => h.opens_at === openDays[0].opens_at && h.closes_at === openDays[0].closes_at
  )

  const hourRows = sameHours ? openDays.slice(0, 1) : openDays

  return (
    <div className="mt-6 mb-12 ms-6 me-10 flex flex-col gap-6">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-label-lg font-semibold">{court.name}</h1>
        <Link href="/owner/pitches" className="text-label-sm text-brand">
          رجوع للملاعب
        </Link>
      </div>

      <Section title="البيانات الأساسية">
        <div className="grid gap-6 md:grid-cols-2">
          <TextField label="اسم الملعب" value={court.name} />
          <TextField label="نوع الرياضة" value={court.sport} />
          <TextField label="حجم الملعب" value={court.sport_format.name} />
          <TextField label="اسم المكان" value={venue.name} />
          <TextField label="المحافظة" value={venue.governorate} />
          <TextField label="المدينة" value={venue.city} />
        </div>
        <TextField label="العنوان بالتفصيل" value={venue.address} />
        <Field label="وصف الملعب">
          <textarea rows={3} className={`${controlClass} h-auto py-3`} defaultValue={court.description ?? ""} />
        </Field>
        <div className="flex flex-col gap-3">
          <span className="text-label-sm text-muted-foreground">الخدمات المتاحة</span>
          <div className="flex flex-wrap gap-3">
            {amenities.map((a) => (
              <Pill key={a.id} label={amenityName(a)} checked={selected.has(a.id)} />
            ))}
          </div>
        </div>
      </Section>

      <Section title="صور الملعب">
        {coverUrl ? (
          
          <img src={coverUrl} alt={court.name} className="h-72 w-full rounded-[14px] object-cover" />
        ) : (
          <p className="text-label-sm text-muted-foreground">لا توجد صور.</p>
        )}
      </Section>

      <Section title="المواعيد والأسعار">
        <div className="flex flex-col gap-3">
          <span className="text-label-sm text-muted-foreground">أيام العمل</span>
          <div className="flex flex-wrap gap-3">
            {DAYS.map((d) => (
              <Pill key={d.value} label={d.label} checked={schedule.working_days.includes(d.value)} />
            ))}
          </div>
        </div>

        {hourRows.map((h) => (
          <div key={h.day_of_week} className="grid gap-6 md:grid-cols-2">
            <TextField type="time" label={sameHours ? "من الساعة" : `${dayName(h.day_of_week)} من`} value={time(h.opens_at)} />
            <TextField type="time" label={sameHours ? "إلى الساعة" : `${dayName(h.day_of_week)} إلى`} value={time(h.closes_at)} />
          </div>
        ))}

        <div className="grid gap-6 md:grid-cols-2">
          <Field label="مدة الحجز">
            <select className={controlClass} defaultValue={String(schedule.slot_duration_minutes)}>
              {SLOT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </Field>
          <TextField type="number" label={`سعر الساعة (${schedule.currency})`} value={schedule.base_hourly_rate} />
        </div>

        {schedule.peak_pricing_rules.map((r, i) => (
          <div key={i} className="grid gap-6 md:grid-cols-3">
            <TextField type="time" label={`ذروة ${dayName(r.day_of_week)} من`} value={time(r.starts_at)} />
            <TextField type="time" label="إلى" value={time(r.ends_at)} />
            <TextField type="number" label={`سعر الذروة (${schedule.currency})`} value={r.hourly_rate} />
          </div>
        ))}

        <Check label="قبول الحجز تلقائياً بدون موافقة يدوية" checked={schedule.auto_accept_bookings} />
      </Section>
    </div>
  )
}
