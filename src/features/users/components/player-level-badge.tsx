import { levelLabels } from "../config/filter-options"
import type { PlayerLevel } from "../types"

export function PlayerLevelBadge({ level }: { level: PlayerLevel }) {
  return (
    <span className="inline-flex h-7.25 min-w-25.5 items-center justify-center rounded-xl border-[0.5px] border-lime bg-surface-4/70 px-4 text-xs font-medium  text-lime">
      {levelLabels[level]}
    </span>
  )
}
