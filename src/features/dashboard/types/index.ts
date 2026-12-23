import type { LucideIcon } from "lucide-react"

export type DashboardRole = "super-admin" | "owner"

export type NavItem = {
  label: string
  href: string
  icon: LucideIcon
}

export type NavGroup = {
 
  title?: string
  items: NavItem[]
}

export type DashboardUser = {
  name: string
  roleLabel: string
  avatarSrc?: string
}

export type StatTone = "brand" | "amber" | "lime" | "danger" | "neutral"

export type StatItem = {
  id: string
  label: string
  value: string
  
  valueDir?: "ltr"
  hint: string
  icon: LucideIcon
  tone: StatTone,
  cardClassName?: string
}

export type TrendPeriod = "week" | "month" | "year"

export type TrendPoint = {
  label: string
  value: number
 
}

export type TrendSeries = {
  total: string
  change: string
  points: TrendPoint[]
  // total?: number
  // change?: number
}

export type BreakdownItem = {
  id: string
  label: string
  value: number
  color: string
}

export type BookingStatus = "completed" | "pending" | "cancelled"

export type BookingRow = {
  id: string
  code: string
  user: string
  pitch: string
  date: string
  sport: string
  amount: string
  status: BookingStatus
}
