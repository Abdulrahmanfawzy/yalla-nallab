export type ReportStatus = "resolved" | "review" | "new"

export type ReportRow = {
  user: string
  target: string
  reason: string
  status: ReportStatus
  action: string
  date: string
  details: string
}

export const REPORTS: ReportRow[] = [
  { user: "راضي محمد", target: "لاعب-كريم حسن", reason: "محتوى مسيء", status: "resolved", action: "عرض", date: "20نوفمبر-10:02ص", details: "شتائم في التعليقات" },
  { user: "أحمد محمود", target: "ملعب-بابل", reason: "معلومات خاطئة", status: "resolved", action: "عرض", date: "21نوفمبر-3:22م", details: "الصور غير حقيقية" },
  { user: "محمد حسن", target: "تقييم-ملعب الشمس", reason: "تطبيق مزعج", status: "review", action: "رد", date: "22نوفمبر-5:30م", details: "تطبيق متكرر" },
  { user: "مصطفى خالد", target: "لاعب-التجمع", reason: "احتيال", status: "new", action: "إلغاء", date: "23نوفمبر-11:06ص", details: "سعر مختلف" },
  { user: "يوسف محمد", target: "لاعب-عمر خالد", reason: "سلوك غير لائق", status: "resolved", action: "عرض", date: "23نوفمبر-2:40م", details: "تأخر عن الموعد" },
]