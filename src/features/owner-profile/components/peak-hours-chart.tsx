"use client"

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import type { PeakHour } from "../types"

const AXIS_TICK = { fill: "var(--ink-soft)", fontSize: 12 }
const X_AXIS_TICK = {
  ...AXIS_TICK,
  style: { direction: "rtl", unicodeBidi: "isolate" },
} as const
const Y_TICKS = [0, 25, 50, 75, 100]

export function PeakHoursChart({ data }: { data: PeakHour[] }) {
  const peak = Math.max(...data.map((item) => item.value))

  const bars = data.map((item) => ({
    ...item,
    fill: item.value === peak ? "var(--brand)" : "var(--surface-4)",
  }))

  return (
    <div dir="ltr" className="h-64.25 w-full">
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <BarChart data={bars} margin={{ top: 8, right: 0, bottom: 0, left: 8 }}>
          <CartesianGrid
            vertical={false}
            strokeDasharray="4 4"
            stroke="var(--line-strong)"
          />

          <XAxis
            dataKey="label"
            reversed
            interval={0}
            axisLine={false}
            tickLine={false}
            tick={X_AXIS_TICK}
            tickMargin={12}
          />

          <YAxis
            orientation="right"
            axisLine={false}
            tickLine={false}
            tick={AXIS_TICK}
            width={44}
            ticks={Y_TICKS}
            domain={[0, 100]}
            tickFormatter={(value: number) => `${value}%`}
          />

          <Tooltip
            cursor={{ fill: "var(--surface-4)", fillOpacity: 0.3 }}
            contentStyle={{
              background: "var(--card)",
              border: "1px solid var(--line-strong)",
              borderRadius: 12,
              color: "var(--ink)",
              fontSize: 12,
            }}
            labelStyle={{ color: "var(--ink-soft)" }}
            itemStyle={{ color: "var(--ink)" }}
            formatter={(value) => `${value}%`}
          />

          <Bar
            dataKey="value"
            name="نسبة الحجوزات"
            radius={[8, 8, 0, 0]}
            maxBarSize={28}
            isAnimationActive={false}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}