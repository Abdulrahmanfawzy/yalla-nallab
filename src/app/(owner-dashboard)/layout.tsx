import type { ReactNode } from "react"

import { DashboardShell } from "@/features/dashboard/components/shell/dashboard-shell"
import { ownerUser } from "@/features/dashboard/mocks/owner"

export default function OwnerDashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <DashboardShell role="owner" user={ownerUser}>
      {children}
    </DashboardShell>
  )
}
