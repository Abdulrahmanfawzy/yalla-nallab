import type { Metadata } from "next"

import { StatsGrid } from "@/features/dashboard/components/stats-grid"
import { ComplaintReasonsCard } from "@/features/complaints/components/complaint-reasons-card"
import { ComplaintsManagement } from "@/features/complaints/components/complaints-management"
import { TopComplaintPitchesCard } from "@/features/complaints/components/top-complaint-pitches-card"
import { complaints } from "@/features/complaints/mocks/complaints"
import {
  complaintReasons,
  topComplaintPitches,
} from "@/features/complaints/mocks/insights"
import { complaintsStats } from "@/features/complaints/mocks/stats"

export const metadata: Metadata = { title: "الدعم و الشكاوي | يلا نلعب" }

export default function SupportPage() {
  return (
    <>
      <StatsGrid stats={complaintsStats}  />

      <div className="grid gap-4 xl:grid-cols-2">
        <TopComplaintPitchesCard data={topComplaintPitches} />
        <ComplaintReasonsCard
          data={complaintReasons}
          total="100"
          totalLabel="حجز"
        />
      </div>

      <ComplaintsManagement complaints={complaints} />
    </>
  )
}
