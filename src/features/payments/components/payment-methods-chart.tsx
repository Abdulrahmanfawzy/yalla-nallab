"use client"

import { Cell, Pie, PieChart } from "recharts"

import type { PaymentMethodShare } from "../types"

type Props = { total: number; items: PaymentMethodShare[] }

export function PaymentMethodsChart({ total, items }: Props) {
  return (

    <section className="flex h-[320px] flex-1 flex-col rounded-2xl border border-line bg-surface p-6">
  <div className="flex items-center justify-between">
    <h3 className="text-heading-6 text-ink-strong">طرق الدفع لإجمالي المدفوعات</h3>
    <p className="text-heading-6 text-brand">{total.toLocaleString("en-US")} ج</p>
  </div>

  <div className="flex flex-1 items-center justify-between gap-8">
    <PieChart width={220} height={220}>
      <Pie
        data={items}
        dataKey="amount"
        nameKey="label"
        innerRadius={72}
        outerRadius={104}
        startAngle={90}
        endAngle={-270}
        stroke="none"
      >
            {items.map((i) => (
              <Cell key={i.label} fill={i.color} />
            ))}
          </Pie>
        </PieChart>

        <ul className="flex flex-1 flex-col gap-6">
          {items.map((i) => (
            <li key={i.label} className="flex items-center gap-4 text-sm">
              <span className="size-3 shrink-0 rounded-full" style={{ backgroundColor: i.color }} />
              <span className="w-24 text-ink">{i.label}</span>
              <span className="w-12 text-lime">%{i.percent}</span>
              <span className="text-ink-soft">{i.amount.toLocaleString("en-US")} ج</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}