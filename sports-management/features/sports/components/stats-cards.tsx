import {
  Activity,
  CalendarCheck,
  CircleCheck,
  LayoutGrid,
  MapPin,
  TennisBall,
  type LucideIcon,
} from "lucide-react"
import { cn } from "cn"
import { sportStats } from "../data"
import { IconSoccerField } from "@tabler/icons-react";

function StatCard({
  label,
  value,
  icon: Icon,
}: {
  label: string
  value: string
  icon: LucideIcon
}) {
  return (
    <div className="flex items-start  gap-4 rounded-xl border border-border bg-card p-6">
        <div
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand "
          )}
        >
          <Icon className="size-5" />
        </div>
        <div className="flex flex-col items-center justify-between gap-3">
            <p className="text-label-md text-muted-foreground">{label}</p>
            <p className="text-heading-5">{value}</p>
        </div>
      
    </div>
  )
}

export function StatsCards() {
  return (
    <div className="w-full justify-between grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="إجمالي الرياضات"
        value={sportStats.total.toLocaleString("en-US")}
        icon={TennisBall}
      />
      <StatCard
        label="الملاعب التي توفر رياضات"
        value={sportStats.availableVenues.toLocaleString("en-US")}
        icon={IconSoccerField}
      />
      <StatCard
        label="الرياضات النشطة"
        value={sportStats.active.toLocaleString("en-US")}
        icon={CircleCheck}
      />
      <StatCard
        label="إجمالي الحجوزات الرياضية"
        value={sportStats.totalBookings.toLocaleString("en-US")}
        icon={CalendarCheck}
      />
    </div>
  )
}