import type { BreakdownItem } from "../types"
import { DashboardCard } from "./dashboard-card"
import { DonutChart } from "./donut-chart"

type SportsBreakdownCardProps = {
  title: string
  description: string
  data: BreakdownItem[]
  total: string
  totalLabel: string
  chartOrder?: string[]
  className?: string
}

/** Super admin: bookings by sport (donut + legend with percentages). */
export function SportsBreakdownCard({
  title,
  description,
  data,
  total,
  totalLabel,
  chartOrder,
  className,
}: SportsBreakdownCardProps) {
  return (
    <DashboardCard title={title} description={description} className={className}>
      <div className="flex flex-wrap items-center justify-center gap-8">
       
        <DonutChart
          data={data}
          centerValue={total}
          centerLabel={totalLabel}
          sliceOrder={chartOrder}
        />

        <ul className="flex w-41.5 flex-col gap-8">
          {data.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between text-sm font-medium text-ink"
            >
              <span className="flex items-center gap-2">
                <span
                  aria-hidden
                  className="size-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                {item.label}
              </span>
              <span>{item.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </DashboardCard>
  )
}
