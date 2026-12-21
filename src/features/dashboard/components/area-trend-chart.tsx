"use client"

import { useId } from "react"
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import type { TrendPoint } from "../types"

const AXIS_TICK = { fill: "var(--ink-soft)", fontSize: 12 }
const X_AXIS_TICK = {
  ...AXIS_TICK,
  style: { direction: "rtl", unicodeBidi: "isolate" },
} as const

const yFormatters = {
  thousands: (value: number) => (value === 0 ? "0" : `${value / 1000}k`),
}

export type YAxisFormat = keyof typeof yFormatters

type AreaTrendChartProps = {
  points: TrendPoint[]
  showYAxis?: boolean
  yTicks?: number[]
  yFormat?: YAxisFormat
}

export function AreaTrendChart({
  points,
  showYAxis = false,
  yTicks,
  yFormat,
}: AreaTrendChartProps) {
  // useId returns characters that are not valid inside url(#...)
  const gradientId = useId().replace(/[^a-zA-Z0-9_-]/g, "")

  return (
   
    <div dir="ltr" className="h-64.25 w-full">
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <AreaChart
          data={points}
          margin={{ top: 8, right: showYAxis ? 0 : 16, bottom: 0, left: 16 }}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                style={{ stopColor: "var(--brand)", stopOpacity: 0.7 }}
              />
              <stop
                offset="100%"
                style={{ stopColor: "var(--brand)", stopOpacity: 0 }}
              />
            </linearGradient>
          </defs>

          <CartesianGrid
            vertical={false}
            strokeDasharray="4 4"
            stroke="var(--line-strong)"
          />

          <XAxis
            dataKey="label"
            reversed
            interval={points.length > 7 ? "preserveStartEnd" : 0}
            padding={{ left: 8, right: 8 }}
            axisLine={false}
            tickLine={false}
            tick={X_AXIS_TICK}
            tickMargin={12}
          />

          <YAxis
            hide={!showYAxis}
            orientation="right"
            axisLine={false}
            tickLine={false}
            tick={AXIS_TICK}
            width={44}
            ticks={yTicks}
            domain={yTicks ? [yTicks[0], yTicks[yTicks.length - 1]] : undefined}
            tickFormatter={yFormat ? yFormatters[yFormat] : undefined}
          />

          <Tooltip
            cursor={{ stroke: "var(--line-strong)" }}
            contentStyle={{
              background: "var(--card)",
              border: "1px solid var(--line-strong)",
              borderRadius: 12,
              color: "var(--ink)",
              fontSize: 12,
            }}
            labelStyle={{ color: "var(--ink-soft)" }}
            itemStyle={{ color: "var(--ink)" }}
            formatter={(value) => Number(value).toLocaleString("en-US")}
          />

          <Area
            type="monotone"
            dataKey="value"
            name="القيمة"
            stroke="var(--lime)"
            strokeWidth={1}
            fill={`url(#${gradientId})`}
            activeDot={{ r: 5, fill: "var(--lime-soft)", stroke: "var(--card)" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
