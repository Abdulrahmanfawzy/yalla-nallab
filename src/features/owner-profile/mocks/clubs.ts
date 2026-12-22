import type { ClubInfoValues } from "../schemas/club-info-schema"
import type { WorkingDay } from "../types"

export const clubInfoDefaults: ClubInfoValues = {
  name: "نادي النصر لكرة القدم",
  phone: "",
  email: "",
  address: "القاهرة العباسية",
  whatsapp: "Wa.me/2001088448301",
}

export const workingDays: WorkingDay[] = [
  { day: "الأحد", hours: "9ص - 12م" },
  { day: "الاثنين", hours: "9ص - 12م" },
  { day: "الثلاثاء", hours: "9ص - 12م" },
  { day: "الأربعاء", hours: "9ص - 12م" },
  { day: "الخميس", hours: "9ص - 12م" },
  { day: "الجمعة", hours: "9ص - 12م" },
  { day: "السبت", hours: "9ص - 12م" },
]