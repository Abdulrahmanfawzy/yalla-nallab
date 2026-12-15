export const REPORT_TYPES = ["الحجوزات", "الإيرادات", "المستخدمين", "الملاعب"];
export const REPORT_PERIODS = ["آخر 7 أيام", "آخر 30 يوماً", "آخر 3 أشهر", "آخر سنة"];
export const REPORT_FORMATS = ["PDF", "Excel", "CSV"];

export type ReportStatus = "completed" | "pending" | "cancelled";

export type GeneratedReport = {
  id: string;
  name: string;
  period: string;
  createdBy: string;
  status: ReportStatus;
  action: "PDF" | "Excel" | "retry";
};

export const GENERATED_REPORTS: GeneratedReport[] = [
  { id: "RK-4821", name: "الإيرادات – نوفمبر", period: "1 – 23 نوفمبر", createdBy: "أحمد حسن", status: "completed", action: "PDF" },
  { id: "RK-4821", name: "الحجوزات الأسبوعي", period: "آخر 7 أيام", createdBy: "محمد إبراهيم", status: "completed", action: "Excel" },
  { id: "RK-4821", name: "أداء الملاعب", period: "أكتوبر – ديسمبر", createdBy: "يوسف محمد", status: "pending", action: "PDF" },
  { id: "RK-4821", name: "نشاط المستخدمين", period: "1 – 31 أكتوبر", createdBy: "خالد أحمد", status: "cancelled", action: "retry" },
];

export const STATUS_META: Record<ReportStatus, { label: string; className: string }> = {
  completed: { label: "مكتمل", className: "bg-lime/15 text-lime" },
  pending: { label: "قيد الانتظار", className: "bg-amber-500/15 text-amber-400" },
  cancelled: { label: "ملغي", className: "bg-red-500/15 text-red-400" },
};