export type PlayerLevel = "beginner" | "intermediate" | "advanced"

export type Match = {
  id: string
  teamOrMatch: string
  venue: string
  date: string
  city: string
  district: string
  level: PlayerLevel
  sport: string
}

export type MatchesTab = "matches" | "teams" | "requests"

export type PlayerStatus = "confirmed" | "pending"

export type MatchPlayer = {
  id: string
  name: string
  joinedAt: string
  level: PlayerLevel
  status: PlayerStatus
}

/** تفاصيل المباراة اللي بتظهر في الـ Drawer (هتيجي من endpoint منفصل لما الباك إند يجهز) */
export type MatchDetails = {
  id: string
  sport: string
  type: string
  level: PlayerLevel
  date: string
  time: string
  venue: {
    name: string
    address: string
    /** مسار صورة من public/ مثلا "/venues/green-sport.jpg" */
    image?: string
  }
  players: {
    required: number
    registered: number
    list: MatchPlayer[]
  }
}

export type Team = {
  id: string         
  name: string
  sport: string
  captain: string
  city: string
  matchesCount: number
  membersCount: number
  level: "beginner" | "intermediate" | "advanced"
}

export type JoinRequestType = "team" | "match"

export type JoinRequest = {
  id: string
  playerName: string
  type: JoinRequestType
  sport: string
  /** تاريخ الطلب كنص جاهز للعرض */
  requestedAt: string
  /** اسم الفريق أو المباراة المطلوب الانضمام لها */
  target: string
  level: PlayerLevel
}
