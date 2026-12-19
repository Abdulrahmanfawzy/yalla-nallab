import { DonutChart } from "@/features/dashboard/components/donut-chart"
import type { BreakdownItem } from "@/features/dashboard/types"

type ComplaintReasonsCardProps = {
  data: BreakdownItem[]
  total: string
  totalLabel: string
}

export function ComplaintReasonsCard({
  data,
  total,
  totalLabel,
}: ComplaintReasonsCardProps) {
  return (
    <section className="flex flex-col rounded-[14px] border border-line-strong bg-card py-4 xl:h-107">
      <h3 className="px-7 text-title font-semibold text-ink">
        أكثر أسباب الشكاوي
      </h3>

      <div className="flex flex-1 flex-wrap items-center justify-center gap-16 px-5">
        <DonutChart
          data={data}
          centerValue={total}
          centerLabel={totalLabel}
          innerRadius="45%"
          valueClassName="text-base font-bold text-ink"
          className="size-43"
        />

        <ul className="flex w-41.5 flex-col gap-6">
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
    </section>
  )
}
