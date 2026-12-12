"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronDown } from "lucide-react"

import { useUrlParams } from "@/hooks/use-url-params"
import { cn } from "@/lib/utils"
import type { Period } from "../schemas/payments-search-schema"

const OPTIONS: { value: Period; label: string }[] = [
  { value: "today", label: "اليوم" },
  { value: "week", label: "الأسبوع" },
  { value: "month", label: "الشهر" },
]

export function PeriodFilter({ value }: { value: Period }) {
  const { setParams } = useUrlParams()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const current = OPTIONS.find((o) => o.value === value) ?? OPTIONS[0]

  // يقفل القائمة لو ضغطتي برّاها أو ضغطتي Escape
  useEffect(() => {
    if (!open) return
    const onMouseDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", onMouseDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("mousedown", onMouseDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  const select = (next: Period) => {
    setParams({ period: next === "today" ? null : next, page: null })
    setOpen(false)
  }

  return (
    // الحاوية دي بتحجز مكان الزر (98x38) عشان الصفحة ماتتحركش لما القائمة تفتح
    <div ref={ref} className="relative h-[38px] w-[98px]">
      <div
        className={cn(
          "absolute inset-x-0 top-0 z-50 overflow-hidden border border-transparent",
          open
            ? "rounded-t-[14px] border-line shadow-lg"
            : "rounded-[14px]"
        )}
      >
        {/* الزر (الـ header) */}
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className={cn(
            "flex h-[36px] w-full items-center bg-filter px-3 text-sm font-medium text-white",
            open ? "flex-row-reverse justify-between" : "gap-2"
          )}
        >
          <ChevronDown
            className={cn(
              "size-4 shrink-0 transition-colors",
              open ? "text-white" : "text-[#B7D978]"
            )}
          />
          <span>{current.label}</span>
        </button>

        {/* القائمة */}
        {open && (
          <ul
            role="listbox"
            className="flex h-[98px] flex-col justify-between bg-surface-2 py-1"
          >
            {OPTIONS.map((o) => (
              <li
                key={o.value}
                role="option"
                aria-selected={o.value === value}
                onClick={() => select(o.value)}
                className={cn(
                  "h-[25px] w-full cursor-pointer px-3 text-start text-sm leading-[25px] text-white hover:bg-filter",
                  o.value === value && "bg-filter"
                )}
              >
                {o.label}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}