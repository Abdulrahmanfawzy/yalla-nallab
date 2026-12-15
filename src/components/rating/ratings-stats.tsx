import { FileText, Star, ThumbsUp, CheckSquare } from "lucide-react"

import { StatCard } from "@/components/common/stat-card"

export function RatingsStats() {
  return (
    <div className="grid grid-cols-1 justify-items-start gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        decorated
        title="إجمالي التقييمات"
        value="1,240"
        hint="4% أفضل من الأسبوع الماضي"
        icon={Star}
      />
      <StatCard
        title="متوسط التقييم"
        value="4,3"
        hint="6% أفضل من الأسبوع الماضي"
        icon={ThumbsUp}
      />
      <StatCard
        title="بلاغات جديدة"
        value="18"
        hint="3% زيادة عن الأسبوع الماضي"
        icon={FileText}
      />
      <StatCard
        title="بلاغات تم حلها"
        value="60"
        hint="5% زيادة عن الأسبوع الماضي"
        icon={CheckSquare}
      />
    </div>
  )
}