import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type DashboardCardProps = {
  title: string
  description?: string
  action?: ReactNode
  className?: string
  children: ReactNode
}

export function DashboardCard({
  title,
  description,
  action,
  className,
  children,
}: DashboardCardProps) {
  return (
    <section
      className={cn(
        "flex flex-col gap-8 rounded-[14px] border border-line-strong bg-card px-6 py-8",
        className,
      )}
    >
      <header className="flex items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h3 className="text-title font-semibold text-ink">{title}</h3>
          {description && (
            <p className="text-base font-medium text-ink-soft">{description}</p>
          )}
        </div>
        {action}
      </header>

      {children}
    </section>
  )
}
