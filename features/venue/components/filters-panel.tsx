"use client"

import { useRouter, usePathname, useSearchParams } from "next/navigation"
import { useState } from "react"
import { Check, RotateCcw, SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { bookingsOptions, priceOptions, ratingOptions } from "../filters"

type Option = { value: string; label: string }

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
        <SelectTrigger className="h-10 w-full">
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

export function FiltersPanel({
  cities,
  children,
}: {
  cities: string[]
  children: React.ReactNode 
}) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [open, setOpen] = useState(false)

  const [city, setCity] = useState(searchParams.get("city") ?? "")
  const [rating, setRating] = useState(searchParams.get("rating") ?? "")
  const [bookings, setBookings] = useState(searchParams.get("bookings") ?? "")
  const [price, setPrice] = useState(searchParams.get("price") ?? "")

  function apply() {
    const params = new URLSearchParams(searchParams.toString())
    const entries = { city, rating, bookings, price }
    for (const [key, val] of Object.entries(entries)) {
      if (val) params.set(key, val)
      else params.delete(key)
    }
    params.delete("page")
    router.replace(`${pathname}?${params.toString()}`)
  }

  function reset() {
    setCity("")
    setRating("")
    setBookings("")
    setPrice("")
    const params = new URLSearchParams(searchParams.toString())
    ;["city", "rating", "bookings", "price", "page"].forEach((k) =>
      params.delete(k)
    )
    router.replace(`${pathname}?${params.toString()}`)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex-1">{children}</div>
        <Button variant="outline" onClick={() => setOpen((o) => !o)}>
          <SlidersHorizontal />
          فلاتر
        </Button>
      </div>

      {open && (
        <div className="space-y-4 rounded-xl border border-border bg-muted p-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Field
              label="الموقع"
              value={city}
              onChange={setCity}
              options={cities.map((c) => ({ value: c, label: c }))}
              allLabel="جميع الأماكن"
            />
            <Field
              label="التقييم"
              value={rating}
              onChange={setRating}
              options={ratingOptions}
              allLabel="جميع التقييمات"
            />
            <Field
              label="عدد الحجوزات"
              value={bookings}
              onChange={setBookings}
              options={bookingsOptions}
              allLabel="جميع الحجوزات"
            />
            <Field
              label="السعر"
              value={price}
              onChange={setPrice}
              options={priceOptions}
              allLabel="جميع الأسعار"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={reset}>
              <RotateCcw />
              إعادة تعيين
            </Button>
            <Button onClick={apply}>
              <Check />
              تطبيق الفلاتر
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}