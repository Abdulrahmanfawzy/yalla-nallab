import { DashboardCard } from "@/features/dashboard/components/dashboard-card"

import { peakHours } from "../mocks/charts"
import { PeakHoursChart } from "./peak-hours-chart"

export function PeakHoursCard() {
  return (
    <DashboardCard
      title="ساعات الذروة"
      action={
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/20 px-3 py-1 text-xs font-medium text-lime-soft">
          <span aria-hidden className="size-2 rounded-full bg-brand" />
          ساعة الذروة
        </span>
      }
    >
      <PeakHoursChart data={peakHours} />
    </DashboardCard>
  )
}