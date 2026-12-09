"use client"

import { useState } from "react"
import { Star, ChevronLeft, ChevronRight, ChevronDown } from "lucide-react"
import { TableToolbar } from "./table-toolbar"

type Status = "done" | "pending" | "cancelled"

const rows = [
  { user: "راضي محمد", court: "بادل بوينت", rating: 4, status: "done", action: "عرض", date: "20نوفمبر-10:02ص" },
  { user: "أحمد محمود", court: "نادي الصيد", rating: 3, status: "done", action: "عرض", date: "21نوفمبر-3:22م" },
  { user: "محمد حسن", court: "ملعب الشمس", rating: 3, status: "pending", action: "رد", date: "22نوفمبر-5:30م" },
  { user: "مصطفى خالد", court: "ماركانا", rating: 3, status: "cancelled", action: "إلغاء", date: "23نوفمبر-11:06ص" },
  { user: "يوسف محمد", court: "فيكتوريا كولدج", rating: 4, status: "done", action: "عرض", date: "23نوفمبر-2:40م" },
] satisfies {
  user: string; court: string; rating: number
  status: Status; action: string; date: string
}[]

const statusMap: Record<Status, { label: string; cls: string }> = {
  done: { label: "مكتمل", cls: "bg-brand/25 text-ink" },
  pending: { label: "قيد الانتظار", cls: "bg-amber-700/60 text-amber-100" },
  cancelled: { label: "ملغي", cls: "bg-red-900/60 text-red-200" },
}

function Stars({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5" dir="ltr" aria-label={`${value} من 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`size-4 ${
            i < 5 - value ? "text-ink-soft/40" : "fill-yellow-400 text-yellow-400"
          }`}
        />
      ))}
    </div>
  )
}

export function RatingsTable() {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(7)
  const total = 22
  const pages = Math.ceil(total / pageSize)
  const from = (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)

  return (
    <section className="rounded-2xl border border-line bg-surface-2 p-4">
      <TableToolbar />

      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-center text-sm">
          <thead>
            <tr className="text-ink-soft">
              <th className="w-10 p-3"><input type="checkbox" className="size-4 accent-brand" /></th>
              <th className="p-3 text-start font-medium">اسم المستخدم</th>
              <th className="p-3 font-medium">الملعب</th>
              <th className="p-3 font-medium">التقييمات</th>
              <th className="p-3 font-medium">الحالة</th>
              <th className="p-3 font-medium">الاجراءات</th>
              <th className="p-3 font-medium">التاريخ و الوقت</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const s = statusMap[r.status]
              return (
                <tr key={i} className="border-t border-line/60">
                  <td className="p-3"><input type="checkbox" className="size-4 accent-brand" /></td>
                  <td className="p-3 text-start">{r.user}</td>
                  <td className="p-3">{r.court}</td>
                  <td className="p-3"><div className="flex justify-center"><Stars value={r.rating} /></div></td>
                  <td className="p-3">
                    <span className={`inline-block min-w-20 rounded-md px-3 py-1 text-xs ${s.cls}`}>{s.label}</span>
                  </td>
                  <td className="p-3">
                    <button className="min-w-14 rounded-md bg-surface-3 px-3 py-1 text-xs hover:bg-surface-4">
                      {r.action}
                    </button>
                  </td>
                  <td className="p-3 text-ink-soft" dir="rtl">{r.date}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-soft">
        <div className="flex items-center gap-2">
          <span>عدد الصفوف المعروضة:</span>
          <div className="relative">
            <select
              value={pageSize}
              onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1) }}
              className="appearance-none rounded-md border border-line bg-surface-3 py-1 ps-3 pe-7 text-ink"
            >
              {[7, 10, 20].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute end-2 top-1/2 size-3 -translate-y-1/2" />
          </div>
          <span>عرض {from} - {to} من {total}</span>
        </div>

        <nav className="flex items-center gap-1" aria-label="الترقيم">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="flex items-center gap-1 rounded-md px-2 py-1 disabled:opacity-40"
          >
            <ChevronRight className="size-3" /> السابق
          </button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              onClick={() => setPage(n)}
              aria-current={n === page ? "page" : undefined}
              className={`size-7 rounded-md ${
                n === page ? "bg-brand text-white" : "bg-surface-3 hover:bg-surface-4"
              }`}
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(pages, p + 1))}
            disabled={page === pages}
            className="flex items-center gap-1 rounded-md bg-surface-3 px-2 py-1 disabled:opacity-40"
          >
            التالي <ChevronLeft className="size-3" />
          </button>
        </nav>
      </div>
    </section>
  )
}