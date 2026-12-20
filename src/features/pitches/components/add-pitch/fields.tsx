import { cn } from "@/lib/utils"

export const controlClass =
  "h-11 w-full rounded-[14px] border border-surface-4 bg-surface-3 px-4 text-label-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring disabled:opacity-50"

export function Field({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={cn("flex flex-col gap-2", className)}>
      <span className="text-label-sm text-muted-foreground">{label}</span>
      {children}
    </label>
  )
}

export function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "h-11 rounded-[14px] border px-5 text-label-sm transition-colors",
        active ? "border-brand bg-brand/15 text-brand" : "border-surface-4 bg-surface-3 hover:bg-surface-4"
      )}
    >
      {children}
    </button>
  )
}
