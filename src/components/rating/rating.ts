export type Status = "done" | "pending" | "cancelled"

export type Row = {
  user: string
  court: string
  rating: number
  status: Status
  action: string
  date: string
}

export const ROWS: Row[] = [
  { user: "راضي محمد", court: "بادل بوينت", rating: 4, status: "done", action: "عرض", date: "20نوفمبر-10:02ص" },
  { user: "أحمد محمود", court: "نادي الصيد", rating: 3, status: "done", action: "عرض", date: "21نوفمبر-3:22م" },
  { user: "محمد حسن", court: "ملعب الشمس", rating: 3, status: "pending", action: "رد", date: "22نوفمبر-5:30م" },
  { user: "مصطفى خالد", court: "ماركانا", rating: 3, status: "cancelled", action: "إلغاء", date: "23نوفمبر-11:06ص" },
  { user: "يوسف محمد", court: "فيكتوريا كولدج", rating: 4, status: "done", action: "عرض", date: "23نوفمبر-2:40م" },
]