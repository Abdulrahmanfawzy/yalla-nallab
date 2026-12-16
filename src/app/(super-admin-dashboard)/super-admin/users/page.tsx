import { StatsGrid } from "@/features/dashboard/components/stats-grid"
import { UsersManagement } from "@/features/users/components/users-management"
import { UsersPageHeader } from "@/features/users/components/users-page-header"
import { usersStats } from "@/features/users/mocks/stats"
import { users } from "@/features/users/mocks/users"
import type { Metadata } from "next"




export const metadata: Metadata = { title: "إدارة المستخدمين | يلا نلعب" }

export default function UsersPage() {
  return (
    <>
      <UsersPageHeader />
      <StatsGrid stats={usersStats} />
      <UsersManagement users={users} />

     
    </>
  )
}
