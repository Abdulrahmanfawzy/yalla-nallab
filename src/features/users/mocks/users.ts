import type { AccountStatus, PlayerLevel, User } from "../types"

const MS_PER_DAY = 86_400_000

function daysAgo(days: number) {
  return new Date(Date.now() - days * MS_PER_DAY).toISOString().slice(0, 10)
}

type Row = [
  name: string,
  city: string,
  status: AccountStatus,
  level: PlayerLevel,
  registeredDaysAgo: number,
  bookingsCount: number,
]

const rows: Row[] = [
  ["زينة عصام", "طنطا", "active", "beginner", 0, 6],
  ["احمد محمد", "القاهرة", "active", "beginner", 2, 5],
  ["علي محسن", "الجيزة", "pending", "intermediate", 9, 4],
  ["علا عادل", "المنصورة", "active", "advanced", 21, 9],
  ["زين علي", "الجيزة", "pending", "advanced", 45, 6],
  ["مريم حسن", "القاهرة", "active", "beginner", 0, 3],
  ["يوسف علي", "الإسكندرية", "active", "intermediate", 1, 12],
  ["نور الدين", "طنطا", "cancelled", "beginner", 6, 0],
  ["سارة إبراهيم", "المنصورة", "active", "beginner", 3, 2],
  ["محمود سمير", "الجيزة", "active", "advanced", 14, 15],
  ["هدى خالد", "القاهرة", "pending", "beginner", 4, 1],
  ["كريم فتحي", "الإسكندرية", "active", "intermediate", 28, 8],
  ["ياسمين طارق", "أسيوط", "active", "beginner", 0, 7],
  ["عمر وائل", "طنطا", "cancelled", "intermediate", 60, 11],
  ["منى أشرف", "القاهرة", "active", "advanced", 33, 10],
  ["حسام رضا", "الجيزة", "active", "beginner", 5, 5],
  ["دينا مصطفى", "المنصورة", "pending", "intermediate", 17, 6],
  ["أحمد سعيد", "أسيوط", "active", "beginner", 2, 4],
  ["ليلى ماهر", "الإسكندرية", "active", "advanced", 90, 13],
  ["خالد عادل", "القاهرة", "cancelled", "beginner", 120, 0],
  ["رنا ياسر", "طنطا", "active", "intermediate", 8, 9],
  ["باسم نبيل", "الجيزة", "active", "beginner", 0, 2],
]

export const users: User[] = rows.map(
  ([name, city, status, level, registeredDaysAgo, bookingsCount], index) => ({
    id: `user-${index + 1}`,
    name,
    city,
    phone: index < 5 ? "01234564837" : `010${String(2000000 + index * 3719).padStart(8, "0")}`,
    status,
    level,
    registeredAt: daysAgo(registeredDaysAgo),
    bookingsCount,
  }),
)
