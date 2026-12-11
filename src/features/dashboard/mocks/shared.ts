import type { BookingRow, TrendPoint } from "../types"

export const weekDays = [
  "السبت",
  "الأحد",
  "الاثنين",
  "الثلاثاء",
  "الأربعاء",
  "الخميس",
  "الجمعة",
]

export const monthWeeks = ["الأسبوع 1", "الأسبوع 2", "الأسبوع 3", "الأسبوع 4"]

export const yearMonths = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
]

export function toPoints(labels: string[], values: number[]): TrendPoint[] {
  return labels.map((label, index) => ({ label, value: values[index] ?? 0 }))
}

/** Same four rows in both dashboards (see Figma). Replace with API data later. */
export const recentBookings: BookingRow[] = [
  {
    id: "1",
    code: "BK-4821",
    user: "زينة عصام",
    pitch: "بادل بوينت",
    date: "20 مايو , 8:00 مساءً",
    sport: "بادل",
    amount: "250 ج.م",
    status: "completed",
  },
  {
    id: "2",
    code: "BK-4821",
    user: "مريم حسن",
    pitch: "نادي النخيل",
    date: "4 مايو , 3:00 مساءً",
    sport: "تنس",
    amount: "120 ج.م",
    status: "completed",
  },
  {
    id: "3",
    code: "BK-4821",
    user: "احمد حسن",
    pitch: "ملاعب جول القاهرة",
    date: "5 مايو , 12:00 مساءً",
    sport: "كرة قدم",
    amount: "200 ج.م",
    status: "pending",
  },
  {
    id: "4",
    code: "BK-4821",
    user: "يوسف علي",
    pitch: "أرينا سبورتس",
    date: "2 مايو , 5:00 مساءً",
    sport: "كرة قدم",
    amount: "250 ج.م",
    status: "cancelled",
  },
]
