import type { ReactNode } from "react"

import { Header } from "@/features/dashboard/components/shell/header"
import { ownerUser } from "@/features/dashboard/mocks/owner"

import { OwnerSidebar } from "./components/owner-sidebar"

export default function OwnerDashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <div className="flex min-h-dvh bg-background text-ink">
      <OwnerSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header role="owner" user={ownerUser} showBreadcrumb />
        <main className="flex flex-1 flex-col">{children}</main>
      </div>
    </div>
  )
}