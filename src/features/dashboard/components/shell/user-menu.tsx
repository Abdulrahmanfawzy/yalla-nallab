import { ChevronDown } from "lucide-react"
import Image from "next/image"

import type { DashboardUser } from "../../types"

export function UserMenu({ user }: { user: DashboardUser }) {
  return (
    <button
      type="button"
      aria-haspopup="menu"
      className="flex h-11 w-48 items-center gap-2 rounded-xl border border-line-strong bg-card px-2.5 py-1.5 text-start transition-colors hover:bg-surface-4"
    >
      {user.avatarSrc ? (
        <Image
          src={user.avatarSrc}
          alt=""
          width={32}
          height={32}
          className="size-8 shrink-0 rounded-full object-cover"
        />
      ) : (
        <span
          aria-hidden
          className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-deep text-sm font-semibold text-brand-bright"
        >
          {user.name.charAt(0)}
        </span>
      )}

      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-sm font-semibold text-ink">{user.name}</span>
        <span className="truncate text-xs font-medium text-ink-soft">
          {user.roleLabel}
        </span>
      </span>

      <ChevronDown className="size-4 shrink-0 text-ink-soft" aria-hidden />
    </button>
  )
}
