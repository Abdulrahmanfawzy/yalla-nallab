"use client"

import { useEffect, useRef, useState } from "react"
import { Check, ChevronDown } from "lucide-react"

import { useUrlParams } from "@/hooks/use-url-params"
import { cn } from "@/lib/utils"
import type { CourtFilters } from "../types"

const chipClass =
  "flex h-11 items-center gap-2 rounded-[14px] border border-surface-4 bg-surface-2 px-4 text-label-sm outline-none focus-visible:border-ring"


export function SportFilter({ sports }: { sports: CourtFilters["sports"] }) {
  const { searchParams, setParams } = useUrlParams()
  const selected = (searchParams.get("sports") ?? "").split(",").filter(Boolean)
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", onDown)
    return () => document.removeEventListener("mousedown", onDown)
  }, [])

  const labels = selected
    .map((id) => sports.find((s) => String(s.id) === id)?.name_ar)
    .filter((n): n is string => Boolean(n))
  const chips = labels.length ? labels : ["الكل"]

  function update(ids: string[]) {
    setParams({ sports: ids.length ? ids.join(",") : null, page: null })
  }

  function toggle(id: string) {
    update(selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id])
  }

  return (
    <div ref={ref} className="relative flex flex-wrap items-center gap-3">
      {chips.map((label) => (
        <button key={label} type="button" className={chipClass} onClick={() => setOpen((o) => !o)}>
          {label}
          <ChevronDown className="size-4" />
        </button>
      ))}

      {open && (
        <div className="absolute start-0 top-full z-20 mt-2 w-56 rounded-[14px] border border-surface-4 bg-surface-2 p-2 shadow-lg">
          <Option active={selected.length === 0} onClick={() => { update([]); setOpen(false) }}>
            الكل
          </Option>
          {sports.length === 0 && (
            <p className="px-3 py-2 text-label-sm text-muted-foreground">تعذر تحميل الرياضات</p>
          )}
          {sports.map((s) => (
            <Option key={s.id} active={selected.includes(String(s.id))} onClick={() => toggle(String(s.id))}>
              {s.name_ar}
            </Option>
          ))}
        </div>
      )}
    </div>
  )
}

function Option({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-center justify-between rounded-[10px] px-3 py-2 text-label-sm hover:bg-surface-3",
        active && "text-brand"
      )}
    >
      {children}
      {active && <Check className="size-4" />}
    </button>
  )
}
