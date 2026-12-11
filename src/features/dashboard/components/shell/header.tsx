import type { DashboardRole, DashboardUser } from "../../types"
import { HeaderSearch } from "./header-search"
import { HeaderTitle } from "./header-title"
import { NotificationsButton } from "./notifications-button"
import { UserMenu } from "./user-menu"

type HeaderProps = {
  role: DashboardRole
  user: DashboardUser
  showBreadcrumb: boolean
}

export function Header({ role, user, showBreadcrumb }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-26 items-center justify-between gap-6 border-b border-line-strong bg-background px-6 lg:pe-10">
      <HeaderTitle role={role} showBreadcrumb={showBreadcrumb} />

      <div className="flex min-w-0 flex-1 items-center justify-end gap-4">
        <HeaderSearch />

        <div className="flex shrink-0 items-center gap-3">
          <NotificationsButton />
          <UserMenu user={user} />
        </div>
      </div>
    </header>
  )
}
