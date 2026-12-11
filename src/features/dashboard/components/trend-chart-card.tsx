"use client"

import { useState } from "react"

import type { TrendPeriod, TrendSeries } from "../types"
import { AreaTrendChart, type YAxisFormat } from "./area-trend-chart"
import { DashboardCard } from "./dashboard-card"
import { PeriodTabs } from "./period-tabs"

type TrendChartCardProps = {
  title: string
  description: string
  series: Record<TrendPeriod, TrendSeries>
  showYAxis?: boolean
  yTicks?: number[]
  yFormat?: YAxisFormat
  className?: string
}

export function TrendChartCard({
  title,
  description,
  series,
  showYAxis,
  yTicks,
  yFormat,
  className,
}: TrendChartCardProps) {
  const [period, setPeriod] = useState<TrendPeriod>("week")
  const current = series[period]

  return (
    <DashboardCard
      title={title}
      description={description}
      className={className}
      action={<PeriodTabs value={period} onChange={setPeriod} />}
    >
      <div className="flex flex-col gap-6">
        <p className="flex items-center gap-2">
          <span className="text-title font-bold text-ink">{current.total}</span>
          <span className="text-base text-lime">{current.change}</span>
        </p>

        <AreaTrendChart
          points={current.points}
          showYAxis={showYAxis}
          yTicks={yTicks}
          yFormat={yFormat}
        />
      </div>
    </DashboardCard>
  )
}
