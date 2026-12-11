import type { ReactNode } from "react"

import type { DashboardRole, DashboardUser } from "../../types"
import { Header } from "./header"
import { Sidebar } from "./sidebar"

type DashboardShellProps = {
  role: DashboardRole
  user: DashboardUser
  showBreadcrumb?: boolean
  children: ReactNode
}

export function DashboardShell({
  role,
  user,
  showBreadcrumb = false,
  children,
}: DashboardShellProps) {
  return (
    <div className="flex min-h-dvh bg-background text-ink">
     
      <Sidebar role={role} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header role={role} user={user} showBreadcrumb={showBreadcrumb} />

        <main className="flex-1 px-6 py-8 lg:pe-10">
          <div className="mx-auto flex w-full max-w-282 flex-col gap-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
