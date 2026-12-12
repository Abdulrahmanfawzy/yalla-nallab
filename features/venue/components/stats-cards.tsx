import {
  CheckCircle2,
  Clock,
  LayoutGrid,
  PauseCircle,
  type LucideIcon,
} from "lucide-react"
import { cn } from "cn"

type Tone = "brand" | "warning" | "danger"

type StatCardProps = {
  label: string
  value: number
  icon: LucideIcon
  tone: Tone
}

const toneStyles: Record<Tone, string> = {
  brand: "bg-brand-deep text-brand-bright",
  warning: "bg-warning/15 text-warning",
  danger: "bg-danger-deep/60 text-red-300",
}

function StatCard({ label, value, icon: Icon, tone }: StatCardProps) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-5">
      <div
        className={cn(
          "flex size-10 items-center justify-center rounded-lg",
          toneStyles[tone]
        )}
      >
        <Icon className="size-5" />
      </div>
      <div className="space-y-2">
        <p className="text-label-md text-muted-foreground">{label}</p>
        <p className="text-heading-5">{value.toLocaleString("en-US")}</p>
      </div>
      
    </div>
  )
}

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="إجمالي الملاعب" value={1250} icon={LayoutGrid} tone="brand" />
      <StatCard label="في انتظار الموافقة" value={120} icon={Clock} tone="warning" />
      <StatCard label="الملاعب النشطة" value={980} icon={CheckCircle2} tone="brand" />
      <StatCard label="الملاعب الموقوفة" value={25} icon={PauseCircle} tone="danger" />
    </div>
  )
}