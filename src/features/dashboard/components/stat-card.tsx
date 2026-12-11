import { cn } from "@/lib/utils"

import type { StatItem, StatTone } from "../types"

const toneStyles: Record<StatTone, string> = {
  brand: "bg-brand/40 text-lime-soft",
  amber: "bg-amber-700/40 text-amber-300",
  lime: "bg-lime/22 text-lime-soft",
}

export function StatCard({
  label,
  value,
  valueDir,
  hint,
  icon: Icon,
  tone,
}: StatItem) {
  return (
    <article className="flex gap-4 rounded-xl border border-line-strong bg-card p-6">
      {/* Icon first = right side in RTL */}
      <div
        className={cn(
          "flex h-10 w-11 shrink-0 items-center justify-center rounded-lg",
          toneStyles[tone],
        )}
      >
        <Icon className="size-5" aria-hidden />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <p className="text-base font-semibold text-ink-soft">{label}</p>
        <p
          dir={valueDir}
          className={cn(
            "text-title font-bold text-ink",
            valueDir === "ltr" && "text-end",
          )}
        >
          {value}
        </p>
        <p className="text-sm whitespace-nowrap text-lime-soft">{hint}</p>
      </div>
    </article>
  )
}
