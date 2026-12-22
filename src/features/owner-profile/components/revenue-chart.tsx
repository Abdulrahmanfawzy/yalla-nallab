import { AreaTrendChart } from "@/features/dashboard/components/area-trend-chart"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"

import { monthlyRevenue, revenueYTicks } from "../mocks/charts"

export function RevenueCard() {
  return (
    <DashboardCard title="الإيرادات الشهرية">
      <AreaTrendChart
        points={monthlyRevenue}
        showYAxis
        yTicks={revenueYTicks}
        yFormat="thousands"
      />
    </DashboardCard>
  )
}