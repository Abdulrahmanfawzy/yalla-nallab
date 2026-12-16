import { Star } from "lucide-react"

import { cn } from "@/lib/utils"
import type { Row, Status } from "@/components/rating/rating"

const statusMap: Record<Status, { label: string; cls: string }> = {
  done: { label: "مكتمل", cls: "bg-brand/25 text-ink" },
  pending: { label: "قيد الانتظار", cls: "bg-amber-700/60 text-amber-100" },
  cancelled: { label: "ملغي", cls: "bg-danger-deep/60 text-red-200" },
}

function Stars({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5" dir="ltr" aria-label={`${value} من 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            "size-4",
            i < value ? "fill-warning text-warning" : "text-ink-soft/40"
          )}
        />
      ))}
    </div>
  )
}

export function RatingsTable({ rows }: { rows: Row[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-205 text-center text-sm">
        <thead>
          <tr className="text-ink-soft">
            <th className="w-10 p-3">
              <input type="checkbox" className="size-4 accent-brand" aria-label="تحديد الكل" />
            </th>
            <th className="p-3 text-start font-medium">اسم المستخدم</th>
            <th className="p-3 font-medium">الملعب</th>
            <th className="p-3 font-medium">التقييمات</th>
            <th className="p-3 font-medium">الحالة</th>
            <th className="p-3 font-medium">الإجراءات</th>
            <th className="p-3 font-medium">التاريخ و الوقت</th>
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
                <td className="p-3">{r.court}</td>
                <td className="p-3">
                  <div className="flex justify-center">
                    <Stars value={r.rating} />
                  </div>
                </td>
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
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}