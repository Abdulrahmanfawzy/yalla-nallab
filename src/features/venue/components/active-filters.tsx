"use client"

import { useRouter, usePathname, useSearchParams } from "next/navigation"
import { X } from "lucide-react"
import {
  bookingsOptions,
  priceOptions,
  ratingOptions,
} from "../filters"

const chips = [
  { key: "city", title: "الموقع", options: null },
  { key: "rating", title: "التقييم", options: ratingOptions },
  { key: "bookings", title: "عدد الحجوزات", options: bookingsOptions },
  { key: "price", title: "السعر", options: priceOptions },
] as const

export function ActiveFilters() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const active = chips.flatMap((chip) => {
    const value = searchParams.get(chip.key)
    if (!value) return []
    const label = chip.options
      ? (chip.options.find((o) => o.value === value)?.label ?? value)
      : value
    return [{ key: chip.key, text: `${chip.title}: ${label}` }]
  })

  if (active.length === 0) return null

  function remove(key: string) {
    const params = new URLSearchParams(searchParams.toString())
    params.delete(key)
    router.replace(`${pathname}?${params.toString()}`)
  }

  return (
    <div className="flex flex-wrap gap-2">
      {active.map((a) => (
        <span
          key={a.key}
          className="inline-flex items-center gap-1.5 rounded-lg bg-brand-subtle px-3 py-1 text-label-md text-brand-bright"
        >
          {a.text}
          <button
            type="button"
            onClick={() => remove(a.key)}
            aria-label="إزالة الفلتر"
          >
            <X className="size-3.5" />
          </button>
        </span>
      ))}
    </div>
  )
}