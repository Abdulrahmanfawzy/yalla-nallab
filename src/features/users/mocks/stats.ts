import { UserCheck, UserPlus, UserRoundCheck, UserX } from "lucide-react"

import type { StatItem } from "@/features/dashboard/types"

export const usersStats: StatItem[] = [
  {
    id: "total",
    label: "إجمالي المستخدمين",
    value: "12,450",
    hint: "+15.3% عن الشهر الماضي",
    icon: UserCheck,
    tone: "brand",
  },
  {
    id: "active",
    label: "المستخدمون النشطون",
    value: "10,820",
    hint: "+12% حسابات مفعلة",
    icon: UserRoundCheck,
    tone: "amber",
  },
  {
    id: "new",
    label: "المستخدمون الجدد",
    value: "1,250",
    hint: "+22% خلال الشهر الحالي",
    icon: UserPlus,
    tone: "lime",
  },
  {
    id: "suspended",
    label: "الحسابات الموقوفة",
    value: "85",
    hint: "- 3.1% حسابات موقوفة مؤقتًا",
    icon: UserX,
    tone: "danger",
  },
]
