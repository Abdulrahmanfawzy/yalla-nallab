import type { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type StatCardProps = {
  title: string
  value: string
  hint: string
  icon: LucideIcon
  tone?: "brand" | "danger"
  decorated?: boolean // الدايرة الخضرا الديكور (كارد إجمالي المدفوعات)
  className?: string
  hintClassName?: string
}

export function StatCard({
  title,
  value,
  hint,
  icon: Icon,
  tone = "brand",
  decorated = false,
  className,
  hintClassName,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "relative isolate flex h-[134px] w-full max-w-[264px] flex-col justify-between overflow-hidden rounded-2xl border border-line bg-surface-2 p-4",
        className
      )}
    >
      {decorated && (
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-10 -end-10 -z-10 size-28 rounded-full bg-brand-deep/70"
        />
      )}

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
      <p className={cn("text-label-sm text-ink-soft", hintClassName)}>{hint}</p>
    </div>
  )
}