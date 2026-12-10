import { Star, FileText, FilePlus2, CheckSquare } from "lucide-react"

const stats = [
  { label: "إجمالي التقييمات", value: "1,240", note: "+4% أفضل عن الأسبوع الماضي", icon: Star },
  { label: "متوسط التقييم", value: "4,3", note: "8% أفضل عن الأسبوع الماضي", icon: FileText },
  { label: "بلاغات جديدة", value: "18", note: "3% زيادة عن الأسبوع الماضي", icon: FilePlus2 },
  { label: "بلاغات تم حلها", value: "60", note: "5% زيادة عن الأسبوع الماضي", icon: CheckSquare },
]

export function StatCards() {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(({ label, value, note, icon: Icon }) => (
        <div key={label} className="rounded-2xl border border-line bg-surface-2 p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-ink-soft">{label}</p>
              <p className="mt-2 text-2xl font-bold">{value}</p>
            </div>
            <span className="rounded-lg bg-brand/20 p-2 text-brand-bright">
              <Icon className="size-4" />
            </span>
          </div>
          <p className="mt-3 text-xs text-lime">{note}</p>
        </div>
      ))}
    </section>
  )
}