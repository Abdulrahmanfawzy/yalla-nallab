"use client"

import { useRouter, usePathname, useSearchParams } from "next/navigation"
import { X } from "lucide-react"
import {
  amountOptions,
  dateOptions,
  paymentOptions,
  sportFilterOptions,
  statusOptions,
} from "../filters"

const chips = [
  { key: "status", title: "الحالة", options: statusOptions },
  { key: "sport", title: "الرياضة", options: sportFilterOptions },
  { key: "date", title: "التاريخ", options: dateOptions },
  { key: "amount", title: "المبلغ", options: amountOptions },
  { key: "payment", title: "طريقة الدفع", options: paymentOptions },
] as const

export function ActiveFilters() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const active = chips.flatMap((chip) => {
    const value = searchParams.get(chip.key)
    if (!value) return []
    const label = chip.options.find((o) => o.value === value)?.label ?? value
    return [{ key: chip.key, text: `${chip.title}: ${label}` }]
  })

  if (active.length === 0) return null

  function remove(key: string) {
    const params = new URLSearchParams(searchParams.toString())
    params.delete(key)
    params.delete("page")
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