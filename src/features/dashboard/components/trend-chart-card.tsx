"use client"
import type { TrendPeriod, TrendSeries } from "../types"
import { AreaTrendChart, type YAxisFormat } from "./area-trend-chart"
import { DashboardCard } from "./dashboard-card"


type TrendChartCardProps = {
  title: string
  description: string
  series: TrendSeries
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



  return (
    <DashboardCard
      title={title}
      description={description}
      className={className}
     
    >
      <div className="flex flex-col gap-6">
        <p className="flex items-center gap-2">
          <span className="text-title font-bold text-ink">{series.total}</span>
          <span className="text-base text-lime">{series.change}</span>
        </p>

        <AreaTrendChart
          points={series.points}
          showYAxis={showYAxis}
          yTicks={yTicks}
          yFormat={yFormat}
        />
      </div>
    </DashboardCard>
  )
}
