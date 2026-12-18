"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, type SelectOption } from "@/features/users/components/users-select"
import { cn } from "@/lib/utils"

const DAYS = ["السبت", "الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"]


const HOUR_OPTIONS: SelectOption[] = Array.from({ length: 24 }, (_, hour) => {
  const period = hour < 12 ? "ص" : "م"
  const hour12 = hour % 12 === 0 ? 12 : hour % 12
  return { value: String(hour), label: `${hour12} ${period}` }
})

// TODO: placeholder options until the real durations and price rules come from the API
const DURATION_OPTIONS: SelectOption[] = [
  { value: "60", label: "60 دقيقة" },
  { value: "90", label: "90 دقيقة" },
  { value: "120", label: "120 دقيقة" },
]

const PRICE_OPTIONS: SelectOption[] = [100, 150, 200, 250, 300, 400, 500].map((price) => ({
  value: String(price),
  label: `${price} ج`,
}))

// Compact dropdown for the hour lists: narrower than the trigger, scrolls after ~5 items
const HOUR_LIST_CLASS = "max-h-40 min-w-28 max-w-28 overflow-y-auto"

type FieldProps = {
  label: string
  value: string
  options: readonly SelectOption[]
  onChange: (value: string) => void
  error?: string
  contentClassName?: string // controls the look of the opened dropdown list
}

// Figma field block: 108px tall = 10 top gap + 24 label + 12 gap + 44 select + 18 reserved for the error line
function Field({ label, value, options, onChange, error, contentClassName }: FieldProps) {
  return (
    <div className="flex min-h-[108px] flex-col">
      <span className="pt-2.5 text-base leading-6 text-ink-soft">{label}</span>
      <Select
        value={value}
        onValueChange={onChange}
        options={options}
        ariaLabel={label}
        className="mt-3"
        contentClassName={contentClassName}
      />
      <p className="min-h-[18px] pt-1 text-xs text-danger">{error}</p>
    </div>
  )
}

export function ScheduleForm() {
  const router = useRouter()

  const [days, setDays] = useState<string[]>([])
  const [values, setValues] = useState({
    from: "",
    to: "",
    duration: "",
    price: "",
    peakPrice: "",
  })
  const [autoAccept, setAutoAccept] = useState(true)

  const setValue = (key: keyof typeof values) => (next: string) =>
    setValues((prev) => ({ ...prev, [key]: next }))

  const toggleDay = (day: string) =>
    setDays((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]))

  return (
    <div className="flex flex-1 flex-col bg-surface px-6 pt-[34px] pb-[42px] lg:px-0">
      {/* Section title */}
      <h2 className="text-lg leading-6 font-semibold text-ink lg:ps-[57px]">المواعيد والأسعار</h2>

      {/* Working days */}
      <p className="mt-[29px] text-base leading-6 text-ink-soft lg:ps-[83px]">أيام العمل</p>

      <div className="mt-[39px] flex flex-wrap gap-x-[26px] gap-y-3 lg:ps-[88px]">
        {DAYS.map((day) => {
          const selected = days.includes(day)

          return (
            <button
              key={day}
              type="button"
              aria-pressed={selected}
              onClick={() => toggleDay(day)}
              className={cn(
                "h-[38px] w-[120px] rounded-[16px] border px-[26px] py-[9px] text-[13px] text-ink-strong outline-hidden transition-colors focus-visible:border-line-brand",
                selected ? "border-brand/80 bg-brand/30" : "border-line-strong bg-surface-3"
              )}
            >
              {day}
            </button>
          )
        })}
      </div>

      {/* Fields: 1079px wide frame, 48px from the start edge and 66px from the end edge */}
      <div className="mt-[44px] flex flex-col gap-[53px] lg:ps-[48px] lg:pe-[66px]">
        <div className="grid grid-cols-1 gap-x-[44.5px] lg:grid-cols-3">
          <Field
            label="من الساعة"
            value={values.from}
            options={HOUR_OPTIONS}
            onChange={setValue("from")}
            contentClassName={HOUR_LIST_CLASS}
          />
          <Field
            label="إلى الساعة"
            value={values.to}
            options={HOUR_OPTIONS}
            onChange={setValue("to")}
            contentClassName={HOUR_LIST_CLASS}
          />
          <Field
            label="مدة الحجز"
            value={values.duration}
            options={DURATION_OPTIONS}
            onChange={setValue("duration")}
          />
        </div>

        {/* The second row has a narrower gap (33px) in Figma */}
        <div className="grid grid-cols-1 gap-x-[33px] lg:grid-cols-[330px_330px]">
          <Field
            label="سعر الساعة(ج)"
            value={values.price}
            options={PRICE_OPTIONS}
            onChange={setValue("price")}
          />
          <Field
            label="سعر الساعة وقت الذروة(ج)"
            value={values.peakPrice}
            options={PRICE_OPTIONS}
            onChange={setValue("peakPrice")}
          />
        </div>

        <label className="flex h-7 w-fit items-center gap-2.5 text-base text-ink-soft">
          <Checkbox
            checked={autoAccept}
            onCheckedChange={(checked) => setAutoAccept(checked === true)}
            className="size-[18px] rounded-[5px] border-lime-strong data-checked:border-lime-strong data-checked:bg-lime-strong data-checked:text-surface"
          />
          قبول الحجز تلقائيا بدون موافقة يدوية
        </label>
      </div>

      {/* Actions: 57px from the start edge, 88px from the end edge */}
      <div className="mt-[94px] flex flex-wrap items-center justify-between gap-4 lg:ps-[57px] lg:pe-[88px]">
        <Button
          type="button"
          variant="secondary"
          onClick={() => router.back()}
          className="h-12 w-[200px] gap-2 rounded-[14px] border-[#254C40] bg-surface-3 p-[10px] text-base font-semibold text-ink hover:bg-surface-3"
        >
          السابق
        </Button>
        <Button
          type="button"
          onClick={() => router.push("/owner/pitches/add-new-pitch")}
          className="h-12 w-[200px] gap-2 rounded-[14px] p-[10px] text-base font-semibold text-ink hover:bg-brand-hover"
        >
          التالي
        </Button>
      </div>
    </div>
  )
}