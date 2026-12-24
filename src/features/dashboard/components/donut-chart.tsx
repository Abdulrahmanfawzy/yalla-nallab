"use client"

import { Pie, PieChart, ResponsiveContainer } from "recharts"

import { cn } from "@/lib/utils"

import type { BreakdownItem } from "../types"

type DonutChartProps = {
  data: BreakdownItem[]
  centerValue: string
  centerLabel: string
  innerRadius?: string
  sliceOrder?: string[]
  className?: string
  valueClassName?: string
}

export function DonutChart({
  data,
  centerValue,
  centerLabel,
  innerRadius = "42%",
  sliceOrder,
  className,
}: DonutChartProps) {
  const ordered = sliceOrder
    ? sliceOrder
        .map((id) => data.find((item) => item.id === id))
        .filter((item): item is BreakdownItem => Boolean(item))
    : data
  const slices = ordered.map((item) => ({ ...item, fill: item.color }))

  return (
    <div dir="ltr" className={cn("relative size-52 shrink-0", className)}>
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <PieChart>
          <Pie
            data={slices}
            dataKey="value"
            nameKey="label"
            innerRadius={innerRadius}
            outerRadius="100%"
            startAngle={180}
            endAngle={-180}
            stroke="none"
            isAnimationActive={false}
          />
        </PieChart>
      </ResponsiveContainer>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2.5">
        <span className="text-title font-bold text-ink">{centerValue}</span>
        <span className="text-base font-medium text-white">{centerLabel}</span>
      </div>
    </div>
  )
}
