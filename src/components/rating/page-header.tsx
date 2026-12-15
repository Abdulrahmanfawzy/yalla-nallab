import Link from "next/link"
import { Plus } from "lucide-react"

import { cn } from "@/lib/utils"

type Props = { active: "ratings" | "reports" }

const BTN =
  "inline-flex h-11 items-center gap-2 rounded-lg px-5 text-button-sm transition-colors"

export function PageHeader({ active }: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-heading-6 text-ink-strong">مرحباً بك في يلا نلعب</h1>
        <p className="mt-1 text-sm text-ink-soft">عرض تفاصيل التقييمات و البلاغات</p>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/ratings/reports"
          className={cn(
            BTN,
            active === "reports"
              ? "bg-button-primary text-button-primary-foreground hover:bg-button-primary-hover"
              : "border border-line-brand text-brand-bright hover:bg-brand-subtle"
          )}
        >
          <Plus className="size-4" />
          إضافة بلاغ
        </Link>
        <Link
          href="/dashboard/ratings"
          className={cn(
            BTN,
            active === "ratings"
              ? "bg-button-primary text-button-primary-foreground hover:bg-button-primary-hover"
              : "border border-line-brand text-brand-bright hover:bg-brand-subtle"
          )}
        >
          <Plus className="size-4" />
          إضافة تقييم
        </Link>
      </div>
    </div>
  )
}