import { TEAMS } from "../data"
import { TeamCard } from "./team-card"

export function TeamsGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {TEAMS.map((t, i) => (
        // key مؤقت: الـ ids static متكررة، هنشيل الـ index لما الداتا الحقيقية توصل
        <TeamCard key={`${t.id}-${i}`} team={t} />
      ))}
    </div>
  )
}