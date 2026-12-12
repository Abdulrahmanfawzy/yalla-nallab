import { Bell } from "lucide-react"

export function NotificationsButton({ hasUnread = true }: { hasUnread?: boolean }) {
  return (
    <button
      type="button"
      aria-label="الإشعارات"
      className="relative flex size-10.5 items-center justify-center rounded-xl border border-line-strong bg-card text-ink transition-colors hover:bg-surface-4"
    >
      <Bell className="size-5" aria-hidden />
      {hasUnread && (
        <span className="absolute start-2.75 top-2.25 size-1.75 rounded-full bg-lime-soft" />
      )}
    </button>
  )
}
