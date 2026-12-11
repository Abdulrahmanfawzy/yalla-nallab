import type { BreakdownItem } from "../types"
import { DashboardCard } from "./dashboard-card"
import { DonutChart } from "./donut-chart"

type BookingStatusCardProps = {
  title: string
  description: string
  data: BreakdownItem[]
  total: string
  totalLabel: string
  chartOrder?: string[]
  className?: string
}


export function BookingStatusCard({
  title,
  description,
  data,
  total,
  totalLabel,
  chartOrder,
  className,
}: BookingStatusCardProps) {
  const sum = data.reduce((acc, item) => acc + item.value, 0)

  return (
    <DashboardCard title={title} description={description} className={className}>
      <div className="flex flex-col items-center gap-8">
        <DonutChart
          data={data}
          centerValue={total}
          centerLabel={totalLabel}
          innerRadius="86%"
          sliceOrder={chartOrder}
          className="size-40"
        />

        <ul className="flex w-full flex-col gap-5">
          {data.map((item) => {
            const percent = Math.round((item.value / sum) * 100)

            return (
              <li key={item.id} className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-sm font-medium">
                  <span className="flex items-center gap-2 text-ink">
                    <span
                      aria-hidden
                      className="size-2 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.label}
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="font-bold text-ink">{item.value}</span>
                    <span className="text-xs text-ink-soft">({percent}%)</span>
                  </span>
                </div>

                <div
                  role="progressbar"
                  aria-label={item.label}
                  aria-valuenow={percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="h-1 overflow-hidden rounded-full bg-background"
                >
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${percent}%`, backgroundColor: item.color }}
                  />
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </DashboardCard>
  )
}
