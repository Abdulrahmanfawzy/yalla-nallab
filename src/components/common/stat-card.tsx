import type { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type StatCardProps = {
  title: string
  value: string
  hint: string
  icon: LucideIcon
  tone?: "brand" | "danger"
}

export function StatCard({ title, value, hint, icon: Icon, tone = "brand" }: StatCardProps) {
  return (
    <div className="flex h-[134px] w-full max-w-[264px] flex-col justify-between rounded-2xl border border-line bg-surface-2 p-4">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm text-ink-soft">{title}</p>
          <p className="text-heading-6 text-ink-strong">{value}</p>
        </div>
        <span
          className={cn(
            "grid size-10 place-items-center rounded-xl",
            tone === "brand" ? "bg-brand-deep text-brand-bright" : "bg-danger-deep/60 text-danger"
          )}
        >
          <Icon className="size-5" />
        </span>
      </div>
      <p className="text-label-sm text-ink-soft">{hint}</p>
    </div>
  )
}
