import { CalendarCheck, Goal, PiggyBank, UserCheck } from "lucide-react"

import type { StatItem } from "@/features/dashboard/types"

export const complaintsStats: StatItem[] = [
  {
    id: "open",
    label: "شكاوي مفتوحة",
    value: "30",
    hint: "8 منها أولوية عالية",
    icon: UserCheck,
    tone: "brand",
  },
  {
    id: "processing",
    label: "قيد المعالجة",
    value: "24",
    hint: "مع فريق الدعم والمالية",
    icon: Goal,
    tone: "lime",
  },
  {
    id: "resolved",
    label: "تم حلها هذا الشهر",
    value: "200",
    hint: "نسبة حل 88%",
    icon: CalendarCheck,
    tone: "amber",
  },
  {
    id: "avg-time",
    label: "متوسط زمن الحل",
    value: "4 ساعات",
    hint: "أسرع من الشهر الماضي",
    icon: PiggyBank,
    tone: "neutral",
  },
]
