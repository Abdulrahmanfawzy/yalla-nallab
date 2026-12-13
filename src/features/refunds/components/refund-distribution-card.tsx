import type { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import type { RefundDistributionItem } from "../types"

type Props = {
  title: string
  icon: LucideIcon
  items: RefundDistributionItem[]
  className?: string
}


export function RefundDistributionCard({ title, icon: Icon, items, className }: Props) {
  return (
    <div
      className={cn(
        "flex h-[140px] w-full max-w-[264px] flex-col justify-between overflow-hidden rounded-2xl border border-line bg-surface-2 p-4",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm text-ink">{title}</p>
        <span className="grid size-10 place-items-center rounded-xl bg-brand-deep text-brand-bright">
          <Icon className="size-5" />
        </span>
      </div>

      <ul className="space-y-2">
        {items.map((i) => (
          <li key={i.label} className="flex items-center justify-between text-label-md">
            <span className="flex items-center gap-2 text-ink">
              <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: i.color }} />
              {i.count} {i.label}
            </span>
            <span className="text-lime">%{i.percent}</span>
            <span className="text-ink-soft">{i.amount.toLocaleString("en-US")} ج</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
