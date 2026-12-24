import type { Complaint } from "../types"

export const complaints: Complaint[] = [
  {
    id: "1",
    code: "BK-4821",
    user: "زينة عصام",
    subject: "خصم المبلغ مرتين",
    category: "payment",
    priority: "high",
    status: "open",
  },
  {
    id: "2",
    code: "BK-4822",
    user: "محمد إبراهيم",
    subject: "مشكلة تعديل الحجز",
    category: "booking",
    priority: "high",
    status: "resolved",
  },
  {
    id: "3",
    code: "BK-4823",
    user: "يوسف محمد",
    subject: "الملعب مقفول",
    category: "pitch",
    priority: "high",
    status: "pending",
  },
  {
    id: "4",
    code: "BK-4824",
    user: "خالد أحمد",
    subject: "إلغاء الحجز",
    category: "booking",
    priority: "medium",
    status: "open",
  },
]
