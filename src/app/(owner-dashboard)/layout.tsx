import type { ReactNode } from "react"
import { DashboardShell } from "@/features/dashboard/components/shell/dashboard-shell"
import { ownerUser } from "@/features/dashboard/mocks/owner"
import { auth } from "@/auth";
import { redirect } from "next/navigation";


 export default async function OwnerDashboardLayout({
  children,
}: {
  children: ReactNode
}) {

  const session= await auth();
  if(!session?.user){
    redirect("/login");
  }
  return (
    <DashboardShell role="owner" user={ownerUser}>
      {children}
    </DashboardShell>
  )
}
