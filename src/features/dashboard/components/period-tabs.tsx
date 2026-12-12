"use client"

import type { TrendPeriod } from "../types"

const labels: Record<TrendPeriod, string> = {
  week: "أسبوع",
  month: "شهر",
  year: "سنة",
}

type PeriodTabsProps = {
  value: TrendPeriod
  onChange: (period: TrendPeriod) => void
}

export function PeriodTabs({ value, onChange }: PeriodTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="الفترة الزمنية"
      className="flex rounded-[8px] bg-background p-1"
    >
      {(Object.keys(labels) as TrendPeriod[]).map((period) => (
        <button
          key={period}
          type="button"
          role="tab"
          aria-selected={value === period}
          onClick={() => onChange(period)}
          className="rounded-[6px] px-2.5 py-1 text-xs font-medium text-ink-soft transition-colors aria-selected:bg-card aria-selected:text-ink aria-selected:shadow-xs"
        >
          {labels[period]}
        </button>
      ))}
    </div>
  )
}
