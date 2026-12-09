import { CircleCheck, CircleX, Trophy, UserRoundCheck } from "lucide-react"

import type { JoinRequest, Match, MatchDetails, MatchPlayer, Team } from "./types"
import type { MatchesSearch } from "./schemas/matches-search-schema"

// داتا static لحد ما الباك إند يجهز
export const MATCHES: Match[] = [
  { id: "BK-4821", teamOrMatch: "فريق الصقور", venue: "بادل بوينت", date: "20 مايو , 8:00 مساء", city: "المنصورة", district: "حي الجامعة", level: "beginner", sport: "بادل" },
  { id: "BK-4822", teamOrMatch: "فريق النخبة", venue: "ملاعب جول القاهرة", date: "5 مايو , 4:00 مساء", city: "طنطا", district: "منطقة الاستاد", level: "intermediate", sport: "كرة قدم" },
  { id: "BK-4823", teamOrMatch: "مباراة ودية", venue: "بادل بوينت", date: "4 مايو , 3:00 مساء", city: "الإسكندرية", district: "سموحة", level: "advanced", sport: "تنس" },
]

export const LEVEL_LABEL = { beginner: "مبتدئ", intermediate: "متوسط", advanced: "متقدم" } as const

export const MATCHES_STATS = [
  { title: "إجمالي المباريات", value: "5,450", hint: "عبر جميع المدن والملاعب", icon: Trophy, tone: "brand" },
  { title: "إجمالي الفرق", value: "850", hint: "فرق نشطة ومسجلة بالمنصة", icon: UserRoundCheck, tone: "brand" },
  { title: "المباريات المكتملة", value: "1,850", hint: "معدل إتمام %91.2", icon: CircleCheck, tone: "brand" },
  { title: "المباريات الملغاة", value: "124", hint: "تشمل الإلغاء التلقائي والإداري", icon: CircleX, tone: "danger" },
] as const

export const MATCHES_TABS = [
  { value: "matches", label: "المباريات", count: 8 },
  { value: "teams", label: "الفرق", count: 6 },
  { value: "requests", label: "طلبات الانضمام", count: 3 },
] as const

/** بيعمل نفس شغل الباك إند: بحث + pagination */
export function getMatches({ q, page, pageSize }: Pick<MatchesSearch, "q" | "page" | "pageSize">) {
  const term = q.toLowerCase()
  const filtered = term
    ? MATCHES.filter((m) =>
        [m.id, m.teamOrMatch, m.venue, m.sport].some((v) => v.toLowerCase().includes(term))
      )
    : MATCHES
  const start = (page - 1) * pageSize
  return { rows: filtered.slice(start, start + pageSize), total: filtered.length }
}

const PLAYERS: MatchPlayer[] = [
  { id: "p1", name: "زياد يوسف أحمد الشافعي", joinedAt: "24 نوفمبر 2026", level: "advanced", status: "confirmed" },
  { id: "p2", name: "محمد عادل حسن", joinedAt: "24 نوفمبر 2026", level: "intermediate", status: "confirmed" },
  { id: "p3", name: "كريم سامح إبراهيم", joinedAt: "25 نوفمبر 2026", level: "advanced", status: "pending" },
  { id: "p4", name: "أحمد خالد منصور", joinedAt: "25 نوفمبر 2026", level: "beginner", status: "confirmed" },
  { id: "p5", name: "عمر طارق السيد", joinedAt: "26 نوفمبر 2026", level: "intermediate", status: "confirmed" },
  { id: "p6", name: "يوسف هشام رمضان", joinedAt: "26 نوفمبر 2026", level: "advanced", status: "pending" },
]

// داتا static لحد ما الباك إند يجهز. المفتاح = رقم المباراة
export const MATCH_DETAILS: Record<string, MatchDetails> = {
  "BK-4821": {
    id: "BK-4821", sport: "بادل", type: "مباراة مفتوحة للانضمام", level: "beginner",
    date: "20 مايو 2026", time: "8:00 مساء — 9:30 مساء",
    venue: { name: "بادل بوينت", address: "حي الجامعة، المنصورة" },
    players: { required: 4, registered: 3, list: PLAYERS.slice(0, 3) },
  },
  "BK-4822": {
    id: "BK-4822", sport: "كرة قدم", type: "مباراة مفتوحة للانضمام", level: "intermediate",
    date: "5 مايو 2026", time: "4:00 مساء — 5:30 مساء",
    venue: { name: "ملاعب جول القاهرة", address: "منطقة الاستاد، طنطا" },
    players: { required: 10, registered: 8, list: PLAYERS },
  },
  "BK-4823": {
    id: "BK-4823", sport: "تنس", type: "مباراة ودية", level: "advanced",
    date: "4 مايو 2026", time: "3:00 مساء — 4:30 مساء",
    venue: { name: "بادل بوينت", address: "سموحة، الإسكندرية" },
    players: { required: 2, registered: 2, list: PLAYERS.slice(0, 2) },
  },
}

/** بترجع undefined لو مفيش تفاصيل للمباراة دي */
export function getMatchDetails(id: string): MatchDetails | undefined {
  return MATCH_DETAILS[id]
}

export const TEAMS: Team[] = [
  { id: "TM-206", name: "فريق الصقور", sport: "كرة قدم", captain: "حازم أيمن", city: "القاهرة", matchesCount: 17, membersCount: 11, level: "advanced" },
  { id: "TM-206", name: "فريق أمواج دمياط", sport: "كرة السلة", captain: "يوسف زين", city: "دمياط", matchesCount: 12, membersCount: 4, level: "advanced" },
  { id: "TM-206", name: "فريق فرسان زايد", sport: "كرة اليد", captain: "زينة عصام", city: "دمياط", matchesCount: 17, membersCount: 11, level: "advanced" },
  { id: "TM-206", name: "فريق التحدي", sport: "كرة اليد", captain: "حازم أيمن", city: "القاهرة", matchesCount: 17, membersCount: 11, level: "advanced" },
  { id: "TM-206", name: "فريق فرسان زايد", sport: "كرة اليد", captain: "خالد علي", city: "دمياط", matchesCount: 17, membersCount: 11, level: "advanced" },
  { id: "TM-206", name: "فريق النخبة", sport: "كرة قدم", captain: "علي أيمن", city: "المنصورة", matchesCount: 17, membersCount: 11, level: "advanced" },
]

export const JOIN_REQUEST_TYPE_LABEL = {
  team: "الانضمام إلى فريق",
  match: "الانضمام إلى مباراة",
} as const

const JOIN_REQUESTS_BASE: Omit<JoinRequest, "id">[] = [
  { playerName: "زينة عصام", type: "team", sport: "بادل", requestedAt: "٢٢ نوفمبر ٢٠٢٦", target: "فريق الصقور", level: "beginner" },
  { playerName: "مريم حسن", type: "match", sport: "بادل", requestedAt: "٢٢ نوفمبر ٢٠٢٦", target: "مباراة ودية", level: "beginner" },
  { playerName: "احمد حسن", type: "match", sport: "تنس", requestedAt: "٢٢ نوفمبر ٢٠٢٦", target: "مباراة ودية", level: "advanced" },
  { playerName: "يوسف علي", type: "team", sport: "كرة قدم", requestedAt: "٢٢ نوفمبر ٢٠٢٦", target: "فريق النخبة", level: "intermediate" },
  { playerName: "زين علي", type: "team", sport: "كرة قدم", requestedAt: "٢٢ نوفمبر ٢٠٢٦", target: "فريق الأبطال", level: "advanced" },
]

// داتا static لحد ما الباك إند يجهز: 22 طلب (بنكرر الـ 5 الأساسيين)
export const JOIN_REQUESTS: JoinRequest[] = Array.from({ length: 22 }, (_, i) => ({
  ...JOIN_REQUESTS_BASE[i % JOIN_REQUESTS_BASE.length],
  id: `JR-${1001 + i}`,
}))

/** بحث (باسم اللاعب أو الفريق/المباراة أو الرياضة) + pagination */
export function getJoinRequests({ q, page, pageSize }: Pick<MatchesSearch, "q" | "page" | "pageSize">) {
  const term = q.toLowerCase()
  const filtered = term
    ? JOIN_REQUESTS.filter((r) =>
        [r.playerName, r.target, r.sport].some((v) => v.toLowerCase().includes(term))
      )
    : JOIN_REQUESTS
  const start = (page - 1) * pageSize
  return { rows: filtered.slice(start, start + pageSize), total: filtered.length }
}
