import { Volleyball } from "lucide-react"

import type { SportEarning } from "../types"

export function SportsEarningsCard({ items }: { items: SportEarning[] }) {
  return (
    <section className="flex h-[320px] w-[360px] shrink-0 flex-col gap-3 rounded-2xl border border-line bg-surface p-5">
      <h3 className="text-heading-7 text-ink-strong">أرباح الرياضات</h3>

      <ul className="flex min-h-0 flex-1 flex-col justify-between gap-2">
        {items.map((s) => (
          <li key={s.sport} className="space-y-1 rounded-xl border border-line bg-surface-2 px-3 py-2">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-ink">
                <Volleyball className="size-4 text-ink-soft" />
                {s.sport}
              </span>
              <span className="text-ink-strong">{s.amount.toLocaleString("en-US")} ج</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-10 text-label-sm text-lime">%{s.percent}</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-600">
                <div className="h-full rounded-full bg-brand" style={{ width: `${s.percent}%` }} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}