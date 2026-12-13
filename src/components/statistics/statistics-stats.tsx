import { ArrowUpRight, ArrowDownRight, CalendarCheck, Landmark, Users, Wallet } from "lucide-react";
import { STATS, type Stat } from "./data"

const ICONS = {
  users: Users,
  venues: Landmark,
  bookings: CalendarCheck,
  revenue: Wallet,
} as const;

function StatCard({ stat }: { stat: Stat }) {
  const Icon = ICONS[stat.icon];
  const Trend = stat.trend === "up" ? ArrowUpRight : ArrowDownRight;
  return (
    <div className="bg-surface-2 border-line flex items-start justify-between gap-3 rounded-xl border p-4">
      <div className="flex flex-col gap-2">
        <span className="text-ink-soft text-sm">{stat.label}</span>
        <p className="text-ink text-2xl font-bold tabular-nums">
          {stat.value}
          {stat.unit && <span className="ms-1 text-base font-medium">{stat.unit}</span>}
        </p>
        <span
          className={`flex items-center gap-1 text-xs ${stat.trend === "up" ? "text-lime" : "text-red-400"}`}
        >
          <Trend className="size-3.5" aria-hidden />
          {stat.change}
        </span>
      </div>
      <span className="bg-surface-3 text-brand-bright flex size-10 shrink-0 items-center justify-center rounded-lg">
        <Icon className="size-5" aria-hidden />
      </span>
    </div>
  );
}

export function StatisticsStats() {
  return (
    <section aria-label="الإحصائيات العامة" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {STATS.map((s) => (
        <StatCard key={s.id} stat={s} />
      ))}
    </section>
  );
}