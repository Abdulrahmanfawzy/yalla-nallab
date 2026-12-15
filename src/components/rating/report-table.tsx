import { cn } from "@/lib/utils"
import type { ReportRow, ReportStatus } from "@/components/rating/report"

const statusMap: Record<ReportStatus, { label: string; cls: string }> = {
  resolved: { label: "تم الحل", cls: "bg-brand/25 text-ink" },
  review: { label: "قيد المراجعة", cls: "bg-amber-700/60 text-amber-100" },
  new: { label: "جديد", cls: "bg-danger-deep/60 text-red-200" },
}

const HEADERS = [
  "اسم المستخدم",
  "المبلغ عليه",
  "سبب البلاغ",
  "الحالة",
  "الإجراءات",
  "التاريخ و الوقت",
  "التفاصيل",
]

export function ReportsTable({ rows }: { rows: ReportRow[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-225 text-center text-sm">
        <thead>
          <tr className="text-ink-soft">
            <th className="w-10 p-3">
              <input type="checkbox" className="size-4 accent-brand" aria-label="تحديد الكل" />
            </th>
            {HEADERS.map((h, i) => (
              <th key={h} className={cn("p-3 font-medium", i === 0 && "text-start")}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const s = statusMap[r.status]
            return (
              <tr key={`${r.user}-${r.date}`} className="border-t border-line/60">
                <td className="p-3">
                  <input type="checkbox" className="size-4 accent-brand" aria-label={`تحديد ${r.user}`} />
                </td>
                <td className="p-3 text-start">{r.user}</td>
                <td className="p-3">{r.target}</td>
                <td className="p-3">{r.reason}</td>
                <td className="p-3">
                  <span className={cn("inline-block min-w-20 rounded-md px-3 py-1 text-xs", s.cls)}>
                    {s.label}
                  </span>
                </td>
                <td className="p-3">
                  <button className="min-w-14 rounded-md bg-surface-3 px-3 py-1 text-xs hover:bg-surface-4">
                    {r.action}
                  </button>
                </td>
                <td className="p-3 text-ink-soft">{r.date}</td>
                <td className="p-3 text-xs font-medium text-ink">{r.details}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}