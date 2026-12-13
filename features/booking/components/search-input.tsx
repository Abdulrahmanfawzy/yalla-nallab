"use client"

import { useRouter, usePathname, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export function SearchInput() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [value, setValue] = useState(searchParams.get("q") ?? "")

  useEffect(() => {
    const timeout = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString())
      const current = params.get("q") ?? ""
      if (current === value) return
      if (value) params.set("q", value)
      else params.delete("q")
      params.delete("page")
      router.replace(`${pathname}?${params.toString()}`)
    }, 300)
    return () => clearTimeout(timeout)
  }, [value])

  return (
    <div className="relative w-full">
      <Search className="pointer-events-none absolute inset-y-0 start-3 my-auto size-4 text-muted-foreground bg-surface-3" />
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="ابحث برقم الحجز أو اسم المستخدم أو اسم الملعب..."
        className="ps-9"
      />
    </div>
  )
}