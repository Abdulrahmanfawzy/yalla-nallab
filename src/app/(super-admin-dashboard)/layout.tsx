import type { ReactNode } from "react"

import { DashboardShell } from "@/features/dashboard/components/shell/dashboard-shell"
import { superAdminUser } from "@/features/dashboard/mocks/super-admin"

export default function SuperAdminDashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <DashboardShell role="super-admin" user={superAdminUser} showBreadcrumb>
      {children}
    </DashboardShell>
  )
}
