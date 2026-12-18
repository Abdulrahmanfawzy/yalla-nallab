export type ComplaintStatus = "open" | "pending" | "resolved"

export type ComplaintPriority = "high" | "medium" | "low"

export type ComplaintCategory = "payment" | "booking" | "pitch" | "other"

export type Complaint = {
  id: string
  code: string
  user: string
  subject: string
  category: ComplaintCategory
  priority: ComplaintPriority
  status: ComplaintStatus
}

export type ComplaintFilters = {
  search: string
  status: ComplaintStatus | "all"
  priority: ComplaintPriority | "all"
  category: ComplaintCategory | "all"
}

export type PitchRisk = "warning" | "watch" | "normal"

export type PitchComplaintStat = {
  id: string
  name: string
  complaints: number
  risk: PitchRisk
}
