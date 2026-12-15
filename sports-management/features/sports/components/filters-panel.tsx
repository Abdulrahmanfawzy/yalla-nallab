"use client"

import { useRouter, usePathname, useSearchParams } from "next/navigation"
import { useState } from "react"
import { Check, RotateCcw, SlidersHorizontal } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { bookingsOptions, kindOptions, venuesOptions } from "../filters"

type Option = { value: string; label: string }

const KEYS = ["venues", "kind", "bookings"] as const
type Key = (typeof KEYS)[number]

function Field({
  label,
  value,
  onChange,
  options,
  allLabel,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  options: Option[]
  allLabel: string
}) {
  const items = [{ value: "all", label: allLabel }, ...options]
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Select
        items={items}
        value={value || "all"}
        onValueChange={(v) => onChange(!v || v === "all" ? "" : String(v))}
      >
        <SelectTrigger className="h-10 w-full  bg-surface-3">
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          {items.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

export function FiltersPanel({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [open, setOpen] = useState(false)

  const [values, setValues] = useState<Record<Key, string>>({
    venues: searchParams.get("venues") ?? "",
    kind: searchParams.get("kind") ?? "",
    bookings: searchParams.get("bookings") ?? "",
  })

  const set = (key: Key) => (v: string) =>
    setValues((prev) => ({ ...prev, [key]: v }))

  function apply() {
    const params = new URLSearchParams(searchParams.toString())
    for (const key of KEYS) {
      if (values[key]) params.set(key, values[key])
      else params.delete(key)
    }
    router.replace(`${pathname}?${params.toString()}`)
  }

  function reset() {
    setValues({ venues: "", kind: "", bookings: "" })
    const params = new URLSearchParams(searchParams.toString())
    KEYS.forEach((k) => params.delete(k))
    router.replace(`${pathname}?${params.toString()}`)
  }

  return (
    <div className="flew flew-col items-center p-6 border border-surface-4 rounded-[14px] space-y-4 bg-card">
      <div className="flex items-center w-full justify-center gap-4 border-b-[0.3px] border-surface-4 h-22.5">
        <div className="flex-1">{children}</div>
        <Button
          variant="outline"
          aria-pressed={open}
          onClick={() => setOpen((o) => !o)}
           className="flex h-12 w-24 items-center justify-center gap-2 rounded-[14px] border border-surface-3 bg-surface-4 px-3 text-ink transition-colors
             aria-pressed:bg-brand aria-pressed:text-white aria-pressed:border-surface-4"
        >
          <SlidersHorizontal 
            aria-pressed={open}
            className="aria-pressed:text-lime"
          />
          فلاتر
        </Button>        
      </div>

      {open && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 w-full h-24.5 justify-between border-b-[0.3px] border-surface-4">
            <Field
              label="عدد الحجوزات"
              value={values.bookings}
              onChange={set("bookings")}
              options={bookingsOptions}
              allLabel="جميع الحجوزات"
            />
            <Field
              label="عدد الملاعب"
              value={values.venues}
              onChange={set("venues")}
              options={venuesOptions}
              allLabel="جميع الملاعب"
            />
            <Field
              label="نوع الرياضة"
              value={values.kind}
              onChange={set("kind")}
              options={kindOptions}
              allLabel="جميع الأنواع"
            />
            
          </div>
          <div className="flex justify-end gap-2 w-full h-16.25 ">
            <Button
              variant="outline"
              onClick={reset}
              className="bg-surface-3 border-surface-4 hover:bg-background/70 w-41.25 h-12 rounded-[14px] border-[0.8px] px-3.5 py-2"
            >
              <RotateCcw />
              إعادة تعيين
            </Button>
            <Button
              onClick={apply}
              className="bg-green-500  hover:bg-brand-deep/80 w-41.25 h-12 rounded-[14px] px-4 py-2"
            >
              <Check />
              تطبيق الفلاتر
            </Button>
              
          </div>
        </>
      )}
    </div>
  )
}