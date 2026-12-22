"use client"

import Link from "next/link"
import { useEffect, useState, useTransition } from "react"

import { Button } from "@/components/ui/button"
import { deleteImage, fetchCities, setPrimaryImage, updateCourt, updateSchedule, uploadImage } from "../actions"
import type { Amenity, City, Governorate, OwnerCourtDetails, Sport } from "../types"
import { DAYS, SLOT_OPTIONS } from "./add-pitch/draft"
import { Field, controlClass } from "./add-pitch/fields"
import { amenityName } from "./add-pitch/step-basic"

type Result = { ok: true; status?: string } | { ok: false; message: string }

function useSave() {
  const [pending, start] = useTransition()
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const run = (fn: () => Promise<Result>, onOk?: () => void, okText = "تم الحفظ بنجاح") =>
    start(async () => {
      const r = await fn()
      if (!r.ok) return setMsg({ ok: false, text: r.message })

      setMsg({ ok: true, text: r.status === "pending_review" ? `${okText} — الملعب دلوقتي قيد المراجعة` : okText })
      onOk?.()
    })
  return { pending, msg, run }
}

const Msg = ({ msg }: { msg: { ok: boolean; text: string } | null }) =>
  msg && <p className={`text-label-sm ${msg.ok ? "text-brand" : "text-red-500"}`}>{msg.text}</p>

function Section({ title, onSave, children }: { title: string; onSave: (fd: FormData) => Promise<Result>; children: React.ReactNode }) {
  const [editing, setEditing] = useState(false)
  const [version, setVersion] = useState(0)
  const { pending, msg, run } = useSave()

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        const fd = new FormData(e.currentTarget)
        run(() => onSave(fd), () => setEditing(false))
      }}
      className="flex flex-col gap-6 rounded-[14px] border border-surface-4 bg-surface p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-label-lg font-semibold">{title}</h2>
        <Button
          type="button"
          variant="outline"
          className="h-10 rounded-[14px] px-6"
          onClick={() => {
            if (editing) setVersion((v) => v + 1) 
            setEditing(!editing)
          }}
        >
          {editing ? "إلغاء" : "تعديل"}
        </Button>
      </div>

      <fieldset key={version} disabled={!editing || pending} className="flex min-w-0 flex-col gap-6">
        {children}
      </fieldset>

      <Msg msg={msg} />
      {editing && (
        <Button type="submit" disabled={pending} className="h-11 self-start rounded-[14px] bg-brand px-10 text-ink-strong">
          {pending ? "جاري الحفظ..." : "حفظ التغييرات"}
        </Button>
      )}
    </form>
  )
}

function TextField(p: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const { label, ...rest } = p
  return (
    <Field label={label}>
      <input className={controlClass} {...rest} />
    </Field>
  )
}

function Check({ label, ...rest }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="flex items-center gap-2 text-label-sm">
      <input type="checkbox" className="size-5 accent-lime" {...rest} />
      {label}
    </label>
  )
}


function Pill({ label, ...rest }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="cursor-pointer">
      <input type="checkbox" className="peer sr-only" {...rest} />
      <span className="flex h-11 items-center rounded-full border border-surface-4 bg-surface-3 px-5 text-label-sm transition-colors peer-checked:border-brand peer-checked:bg-brand/15 peer-checked:text-brand peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-disabled:cursor-default">
        {label}
      </span>
    </label>
  )
}

const dayName = (v: number) => DAYS.find((d) => d.value === v)?.label ?? ""
const time = (v: string) => v.slice(0, 5) // "08:00:00" -> "08:00"

type Props = { court: OwnerCourtDetails; amenities: Amenity[]; sports: Sport[]; governorates: Governorate[] }

export function PitchDetails({ court, amenities, sports, governorates }: Props) {
  const { venue, schedule } = court
  const selected = new Set(court.amenities.map((a) => a.id))


  const formats = sports.find((s) => s.formats.some((f) => f.id === court.sport_format.id))?.formats ?? []

  const [govId, setGovId] = useState(venue.governorate_id)
  const [cityId, setCityId] = useState(venue.city_id)
  const [cities, setCities] = useState<Pick<City, "id" | "name_ar">[]>([{ id: venue.city_id, name_ar: venue.city }])
  useEffect(() => {
    fetchCities(govId).then((list) => list.length && setCities(list))
  }, [govId])

  const openDays = schedule.operating_hours.filter((h) => !h.is_closed)
  const first = openDays[0]
  const sameHours = openDays.every((h) => h.opens_at === first.opens_at && h.closes_at === first.closes_at)

  const saveBasic = (fd: FormData) =>
    updateCourt(court.id, {
      court_name: fd.get("court_name"),
      sport_format_id: Number(fd.get("sport_format_id")),
      city_id: Number(fd.get("city_id")),
      address_line: fd.get("address_line"),
      description: fd.get("description"),
      amenity_ids: fd.getAll("amenity_ids").map(Number),
    })

  const saveSchedule = (fd: FormData) =>
    updateSchedule(court.id, {
      working_days: fd.getAll("working_days").map(Number),
      opens_at: fd.get("opens_at"),
      closes_at: fd.get("closes_at"),
      slot_duration_minutes: Number(fd.get("slot_duration_minutes")),
      base_hourly_rate: Number(fd.get("base_hourly_rate")),
      auto_accept_bookings: fd.get("auto_accept_bookings") === "on",
    })

  return (
    <div className="mt-6 mb-12 ms-6 me-10 flex flex-col gap-6">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-label-lg font-semibold">{court.name}</h1>
        <Link href="/owner/pitches" className="text-label-sm text-brand">رجوع للملاعب</Link>
      </div>

      <Section title="البيانات الأساسية" onSave={saveBasic}>
        <div className="grid gap-6 md:grid-cols-2">
          <TextField label="اسم الملعب" name="court_name" defaultValue={court.name} required />
          <TextField label="نوع الرياضة" defaultValue={court.sport} readOnly />
          <Field label="حجم الملعب">
            <select name="sport_format_id" className={controlClass} defaultValue={court.sport_format.id}>
              {(formats.length ? formats : [{ id: court.sport_format.id, name_ar: court.sport_format.name }]).map((f) => (
                <option key={f.id} value={f.id}>{f.name_ar}</option>
              ))}
            </select>
          </Field>
          <TextField label="اسم المكان" defaultValue={venue.name} readOnly />
          <Field label="المحافظة">
            <select
              className={controlClass}
              value={govId}
              onChange={(e) => {
                setGovId(Number(e.target.value))
                setCities([]) // نفضّي المدن لحد ما مدن المحافظة الجديدة توصل
              }}
            >
              {governorates.map((g) => <option key={g.id} value={g.id}>{g.name_ar}</option>)}
            </select>
          </Field>
          <Field label="المدينة">
            <select name="city_id" className={controlClass} value={cityId} onChange={(e) => setCityId(Number(e.target.value))}>
              {cities.map((c) => <option key={c.id} value={c.id}>{c.name_ar}</option>)}
            </select>
          </Field>
        </div>
        <TextField label="العنوان بالتفصيل" name="address_line" defaultValue={venue.address} required />
        <Field label="وصف الملعب">
          <textarea name="description" rows={3} className={`${controlClass} h-auto py-3`} defaultValue={court.description ?? ""} />
        </Field>
        <div className="flex flex-col gap-3">
          <span className="text-label-sm text-muted-foreground">الخدمات المتاحة</span>
          <div className="flex flex-wrap gap-3">
            {amenities.map((a) => (
              <Pill key={a.id} label={amenityName(a)} name="amenity_ids" value={a.id} defaultChecked={selected.has(a.id)} />
            ))}
          </div>
        </div>
      </Section>

      <ImagesSection court={court} />

      <Section title="المواعيد والأسعار" onSave={saveSchedule}>
        <div className="flex flex-col gap-3">
          <span className="text-label-sm text-muted-foreground">أيام العمل</span>
          <div className="flex flex-wrap gap-3">
            {DAYS.map((d) => (
              <Pill key={d.value} label={d.label} name="working_days" value={d.value} defaultChecked={schedule.working_days.includes(d.value)} />
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <TextField type="time" label="من الساعة" name="opens_at" defaultValue={time(first.opens_at)} required />
          <TextField type="time" label="إلى الساعة" name="closes_at" defaultValue={time(first.closes_at)} required />
        </div>
        {!sameHours && (
          <p className="text-label-sm text-muted-foreground">
            مواعيد الأيام مختلفة حالياً. الحفظ هيطبّق نفس الموعد على كل أيام العمل.
          </p>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          <Field label="مدة الحجز">
            <select name="slot_duration_minutes" className={controlClass} defaultValue={String(schedule.slot_duration_minutes)}>
              {SLOT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </Field>
          <TextField type="number" min={0} label={`سعر الساعة (${schedule.currency})`} name="base_hourly_rate" defaultValue={schedule.base_hourly_rate} required />
        </div>


        <TextField
          type="number"
          label={`سعر الساعة وقت الذروة (${schedule.currency})`}
          defaultValue={schedule.peak_hourly_rate ?? ""}
          placeholder="لا يوجد سعر ذروة"
          readOnly
        />
        {schedule.peak_pricing_rules.map((r, i) => (
          <div key={i} className="grid gap-6 md:grid-cols-3">
            <TextField label="يوم الذروة" defaultValue={dayName(r.day_of_week)} readOnly />
            <TextField type="time" label="من" defaultValue={time(r.starts_at)} readOnly />
            <TextField type="time" label="إلى" defaultValue={time(r.ends_at)} readOnly />
          </div>
        ))}

        <Check label="قبول الحجز تلقائياً بدون موافقة يدوية" name="auto_accept_bookings" defaultChecked={schedule.auto_accept_bookings} />
      </Section>
    </div>
  )
}


function ImagesSection({ court }: { court: OwnerCourtDetails }) {
  const [editing, setEditing] = useState(false)
  const { pending, msg, run } = useSave()
  const images = court.images

  return (
    <section className="flex flex-col gap-6 rounded-[14px] border border-surface-4 bg-surface p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-label-lg font-semibold">صور الملعب</h2>
        <Button type="button" variant="outline" className="h-10 rounded-[14px] px-6" onClick={() => setEditing(!editing)}>
          {editing ? "تم" : "تعديل"}
        </Button>
      </div>

      {images.length === 0 && <p className="text-label-sm text-muted-foreground">لا توجد صور.</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((img) => (
          <div key={img.id} className="flex flex-col gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.url} alt={court.name} className="h-44 w-full rounded-[14px] object-cover" />
            {img.is_primary && <span className="text-label-sm text-brand">الصورة الرئيسية</span>}
            {editing && (
              <div className="flex gap-2">
                {!img.is_primary && (
                  <Button type="button" variant="outline" disabled={pending} className="h-9 flex-1 rounded-[14px]"
                    onClick={() => run(() => setPrimaryImage(court.id, img.id), undefined, "تم تعيين الصورة الرئيسية")}>
                    تعيين كرئيسية
                  </Button>
                )}
                <Button type="button" variant="outline" disabled={pending} className="h-9 flex-1 rounded-[14px] text-red-500"
                  onClick={() => run(() => deleteImage(court.id, img.id), undefined, "تم حذف الصورة")}>
                  حذف
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>

      {editing && (
        <label className="text-label-sm text-brand">
          + إضافة صورة
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            disabled={pending}
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (!file) return
              const fd = new FormData()
              fd.append("images[0]", file) // نفس اسم الحقل في Postman
              fd.append("alt_text", court.name)
              fd.append("set_primary", images.length === 0 ? "1" : "0")
              run(() => uploadImage(court.id, fd), undefined, "تم رفع الصورة")
              e.target.value = ""
            }}
          />
        </label>
      )}
      <Msg msg={msg} />
    </section>
  )
}