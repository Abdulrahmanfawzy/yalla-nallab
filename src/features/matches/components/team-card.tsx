import { MapPin, Trophy, User, Users } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { LEVEL_LABEL } from "../data"
import type { Team } from "../types"

// أول حرفين من اسم الفريق بعد ما نشيل كلمة "فريق" (زي "صق" من "فريق الصقور")
function getInitials(name: string) {
  const clean = name.replace(/^فريق\s+/, "").replace(/^ال/, "")
  return clean.slice(0, 2)
}

export function TeamCard({ team }: { team: Team }) {
  return (
    <div className="rounded-xl border border-line bg-surface-2 p-5">
      {/* الهيدر: الأفاتار + الاسم + الرقم والرياضة */}
      <div className="flex items-center gap-3">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-bright/20 text-base font-bold text-brand-bright">
          {getInitials(team.name)}
        </div>
        <div className="min-w-0">
          <p className="truncate text-base font-bold text-ink">{team.name}</p>
          <p className="text-xs text-ink-soft">
            {team.sport} <span className="mx-1">•</span> <span className="text-lime">#{team.id}</span>
          </p>
        </div>
      </div>

      {/* مربع القائد والمدينة */}
      <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg border border-line bg-surface-3/40 p-4">
        <div className="space-y-1">
          <p className="flex items-center gap-1.5 text-xs text-ink-soft">
            <User className="size-3.5 text-brand-bright" />
            قائد الفريق
          </p>
          <p className="text-sm font-medium text-ink">{team.captain}</p>
        </div>
        <div className="space-y-1">
          <p className="flex items-center gap-1.5 text-xs text-ink-soft">
            <MapPin className="size-3.5 text-lime" />
            المدينة
          </p>
          <p className="text-sm font-medium text-ink">{team.city}</p>
        </div>
      </div>

      {/* الفوتر: المستوى + الأعضاء + المباريات */}
      <div className="mt-4 flex items-center justify-between">
        <Badge variant="outline" className="h-6 rounded-md border-line bg-transparent text-xs text-ink">
          {LEVEL_LABEL[team.level]}
        </Badge>
        <div className="flex items-center gap-4 text-xs text-ink-soft">
          <span className="flex items-center gap-1">
            <Users className="size-3.5" />
            {team.membersCount} أعضاء
          </span>
          <span className="flex items-center gap-1">
            <Trophy className="size-3.5 text-lime" />
            {team.matchesCount} مباراة
          </span>
        </div>
      </div>
    </div>
  )
}