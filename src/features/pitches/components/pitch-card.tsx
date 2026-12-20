"use client"

import Link from "next/link"
import { useOptimistic, useTransition } from "react"
import { ImageIcon } from "lucide-react"
import { toast } from "sonner"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { setCourtActive } from "../actions"
import type { OwnerCourt } from "../types"

export function PitchCard({ court }: { court: OwnerCourt }) {
  const [active, setActive] = useOptimistic(court.is_active)
  const [pending, startTransition] = useTransition()

  function toggle() {
    const next = !active
    startTransition(async () => {
      setActive(next)
      const res = await setCourtActive(court.id, next)
      if (!res.ok) toast.error(res.message)
    })
  }

  return (
    <article className="flex flex-col gap-4 overflow-hidden rounded-[14px] border-[0.8px] border-surface-4 bg-surface p-3">
      <div className="h-36 w-full overflow-hidden rounded-[12px] bg-surface-3">
        {court.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={court.image_url} alt={court.name} className="size-full object-cover" />
        ) : (
          <div className="flex size-full items-center justify-center text-muted-foreground">
            <ImageIcon className="size-8" />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1 px-1">
        <h3 className="line-clamp-1 text-label-md font-semibold" title={court.name}>
          {court.name}
        </h3>
        <p className="line-clamp-1 text-label-sm text-muted-foreground">
          {court.sport} · {court.sport_format}
        </p>
      </div>

      <div className="flex items-center justify-between px-1">
        <span
          className={cn(
            "rounded-full border px-3 py-0.5 text-label-xs",
            active
              ? "border-brand/40 bg-brand/10 text-brand"
              : "border-surface-4 bg-surface-3 text-muted-foreground"
          )}
        >
          {active ? "متاح" : "غير متاح"}
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={active}
          aria-label="تغيير حالة الملعب"
          disabled={pending}
          onClick={toggle}
          className={cn(
            "relative h-5 w-9 rounded-full transition-colors disabled:opacity-60",
            active ? "bg-brand" : "bg-surface-4"
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 size-4 rounded-full bg-white transition-all",
              active ? "inset-s-0.5" : "inset-s-[18px]"
            )}
          />
        </button>
      </div>

      <p className="px-1 text-label-sm font-medium text-lime">
        {court.price_per_hour.toLocaleString("en-US")} ج/ساعة
      </p>

      <div className="flex gap-3">
        <Link
          href={`/owner/pitches/${court.id}/schedule`}
          className={cn(buttonVariants(), "h-11 flex-1 rounded-[14px] bg-brand text-ink-strong hover:bg-brand/90")}
        >
          المواعيد والأسعار
        </Link>
        <Link
          href={`/owner/pitches/${court.id}/edit`}
          className={cn(buttonVariants({ variant: "outline" }), "h-11 flex-1 rounded-[14px]")}
        >
          تعديل
        </Link>
      </div>
    </article>
  )
}
