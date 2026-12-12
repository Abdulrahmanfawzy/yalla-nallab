"use client"

import { useRef, useState, type ChangeEvent } from "react"
import { Search } from "lucide-react"

import { Input } from "@/components/ui/input"
import { useUrlParams } from "@/hooks/use-url-params"

type Props = { placeholder: string; paramKey?: string }

/** سيرش بيكتب في الـ URL (?q=...) بعد 400ms من آخر حرف (debounce). */
export function UrlSearchInput({ placeholder, paramKey = "q" }: Props) {
  const { searchParams, setParams } = useUrlParams()
  const [value, setValue] = useState(searchParams.get(paramKey) ?? "")
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const next = e.target.value
    setValue(next)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      // page: null => نرجع لأول صفحة لما البحث يتغير
      setParams({ [paramKey]: next.trim(), page: null })
    }, 400)
  }

  return (
    <div className="relative h-14 flex-1">
      <Search className="pointer-events-none absolute inset-y-0 start-4 my-auto size-5 text-ink-soft" />
      <Input
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        className="h-full rounded-xl border-line bg-[#1A2723] ps-12 pe-4 text-sm"
      />
    </div>
  )
}