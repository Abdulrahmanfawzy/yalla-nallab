import {
  CalendarCheck,
  CheckCircle2,
  Wallet,
  XCircle,
  type LucideIcon,
} from "lucide-react"
import { cn } from "cn"
import { bookingStats } from "../data"

type Tone = "brand" | "danger"

const toneStyles: Record<Tone, string> = {
  brand: "bg-brand-deep text-brand-bright",
  danger: "bg-danger-deep/60 text-red-300",
}

function StatCard({
  label,
  value,
  icon: Icon,
  tone,
}: {
  label: string
  value: string
  icon: LucideIcon
  tone: Tone
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-6">
      <div
        className={cn(
          "flex size-10 items-center justify-center rounded-lg g-2.5 p-2.5",
          toneStyles[tone]
        )}
      >
        <Icon className="size-5" />
      </div>
      <div className="flex flex-col g-4 space-y-2">
        <p className="text-label-md text-muted-foreground">{label}</p>
        <p className="text-heading-5">{value}</p>
      </div>      
    </div>
  )
}

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 justify-between">
      <StatCard
        label="إجمالي الحجوزات"
        value={bookingStats.total.toLocaleString("en-US")}
        icon={CalendarCheck}
        tone="brand"
      />
      <StatCard
        label="الحجوزات المكتملة"
        value={bookingStats.completed.toLocaleString("en-US")}
        icon={CheckCircle2}
        tone="brand"
      />
      <StatCard
        label="الحجوزات الملغاة"
        value={bookingStats.cancelled.toLocaleString("en-US")}
        icon={XCircle}
        tone="danger"
      />
      <StatCard
        label="إجمالي قيمة الحجوزات"
        value={`${bookingStats.totalValue.toLocaleString("en-US")} ج.م`}
        icon={Wallet}
        tone="brand"
      />
    </div>
  )
}