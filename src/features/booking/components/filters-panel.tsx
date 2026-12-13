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
import {
  amountOptions,
  dateOptions,
  paymentOptions,
  sportFilterOptions,
  statusOptions,
} from "../filters"
import { cn } from "cn"

type Option = { value: string; label: string }

const KEYS = ["status", "sport", "date", "amount", "payment"] as const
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
  children,
}: {
  children: React.ReactNode // حقل البحث
}) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [open, setOpen] = useState(false)

  const [values, setValues] = useState<Record<Key, string>>({
    status: searchParams.get("status") ?? "",
    sport: searchParams.get("sport") ?? "",
    date: searchParams.get("date") ?? "",
    amount: searchParams.get("amount") ?? "",
    payment: searchParams.get("payment") ?? "",
  })

  const set = (key: Key) => (v: string) =>
    setValues((prev) => ({ ...prev, [key]: v }))

  function apply() {
    const params = new URLSearchParams(searchParams.toString())
    for (const key of KEYS) {
      if (values[key]) params.set(key, values[key])
      else params.delete(key)
    }
    params.delete("page")
    router.replace(`${pathname}?${params.toString()}`)
  }

  function reset() {
    setValues({ status: "", sport: "", date: "", amount: "", payment: "" })
    const params = new URLSearchParams(searchParams.toString())
    ;[...KEYS, "page"].forEach((k) => params.delete(k))
    router.replace(`${pathname}?${params.toString()}`)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 p-4 rounded-[14px] border-b justify-between">
        <div className="flex-1">{children}</div>
          <Button
          variant="outline"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className={cn(
            "transition-colors",
            open
              ? "border-line-strong bg-brand-deep text-brand-bright hover:bg-brand-deep/80"
              : "border-line-strong bg-surface-3 text-ink hover:bg-background/70 "
          )}
        >
          <SlidersHorizontal />
          فلاتر
        </Button>
      </div>

      {open && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Field
              label="حالة الحجز"
              value={values.status}
              onChange={set("status")}
              options={statusOptions}
              allLabel="جميع الحالات"
            />
            <Field
              label="الرياضة"
              value={values.sport}
              onChange={set("sport")}
              options={sportFilterOptions}
              allLabel="جميع الرياضات"
            />
            <Field
              label="تاريخ الحجز"
              value={values.date}
              onChange={set("date")}
              options={dateOptions}
              allLabel="جميع التواريخ"
            />
            <Field
              label="المبلغ"
              value={values.amount}
              onChange={set("amount")}
              options={amountOptions}
              allLabel="جميع المبالغ المدفوعة"
            />
            <Field
              label="طريقة الدفع"
              value={values.payment}
              onChange={set("payment")}
              options={paymentOptions}
              allLabel="جميع طرق الدفع"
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