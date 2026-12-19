import type { ReactNode } from "react"

export default function OwnerDashboardPageLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <div className="px-6 py-8 lg:pe-10">
      <div className="mx-auto flex w-full max-w-282 flex-col gap-6">{children}</div>
    </div>
  )
}
