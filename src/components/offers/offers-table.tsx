import { cn } from "@/lib/utils"
import { OfferToggle } from "@/components/offers/offer-toggle"
import type { Offer, OfferStatus } from "@/components/offers/offers"

const statusMap: Record<OfferStatus, { label: string; cls: string }> = {
  active: { label: "نشط", cls: "bg-brand/25 text-ink" },
  limited: { label: "محدود", cls: "bg-amber-700/60 text-amber-100" },
  expired: { label: "منتهي", cls: "bg-danger-deep/60 text-red-200" },
}

const HEADERS = [
  "الملعب",
  "العروض",
  "الكود",
  "الخصم",
  "مرات الاستخدام",
  "التاريخ و الوقت",
  "الحالة",
  "تفعيل",
]

export function OffersTable({ rows }: { rows: Offer[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-205 text-center text-sm">
        <thead>
          <tr className="text-ink-soft">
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
              <tr key={r.id} className="border-t border-line/60">
                <td className="p-4 text-start font-medium">{r.court}</td>
                <td className="p-4">{r.title}</td>
                <td className="p-4 text-ink-soft" dir="ltr">{r.code}</td>
                <td className="p-4">{r.discount}</td>
                <td className="p-4">{r.uses}</td>
                <td className="p-4 text-ink-soft">{r.date}</td>
                <td className="p-4">
                  <span className={cn("inline-block min-w-16 rounded-md px-3 py-1 text-xs", s.cls)}>
                    {s.label}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex justify-center">
                    <OfferToggle defaultChecked={r.enabled} label={`تفعيل ${r.title}`} />
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}