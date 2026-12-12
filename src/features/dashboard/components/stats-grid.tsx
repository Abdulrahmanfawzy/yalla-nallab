import type { StatItem } from "../types"
import { StatCard } from "./stat-card"

export function StatsGrid({ stats }: { stats: StatItem[] }) {
  return (
    <section
      aria-label="الإحصائيات"
      className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
    >
      {stats.map((stat) => (
        <StatCard key={stat.id} {...stat} />
      ))}
    </section>
  )
}
