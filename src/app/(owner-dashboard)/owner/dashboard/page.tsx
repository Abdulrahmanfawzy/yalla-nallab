import type { Metadata } from "next"

import { BookingStatusCard } from "@/features/dashboard/components/booking-status-card"
import { PageIntro } from "@/features/dashboard/components/page-intro"
import { RecentBookingsTable } from "@/features/dashboard/components/recent-bookings-table"
import { StatsGrid } from "@/features/dashboard/components/stats-grid"
import { TrendChartCard } from "@/features/dashboard/components/trend-chart-card"
import {
  bookingsByStatus,
  bookingsByStatusChartOrder,
  ownerRevenueTrend,
  ownerRevenueYTicks,
  ownerStats,
} from "@/features/dashboard/mocks/owner"
import { recentBookings } from "@/features/dashboard/mocks/shared"

export const metadata: Metadata = { title: "لوحة التحكم | يلا نلعب" }

export default function OwnerDashboardPage() {
  return (
    <>
      <PageIntro
        title="مرحبا بك في يلا نلعب"
        description="نظرة عامة علي أداء المنصة و جميع الانشطة"
      />

      <StatsGrid stats={ownerStats} />

      <div className="grid gap-6 xl:grid-cols-[647fr_460fr]">
        <TrendChartCard
          title="إيرادات الملاعب"
          description="تطور إيرادات حجوزات ملاعبك الشهرية بالجنيه المصري"
          series={ownerRevenueTrend}
          showYAxis
          yTicks={ownerRevenueYTicks}
          yFormat="thousands"
        />
        <BookingStatusCard
          title="نشاط الحجوزات"
          description="توزيع حالات الحجوزات في ملاعبك"
          data={bookingsByStatus}
          chartOrder={bookingsByStatusChartOrder}
          total="4,820"
          totalLabel="حجز"
        />
      </div>

      <RecentBookingsTable
        bookings={recentBookings}
        viewAllHref="/owner/bookings"
      />
    </>
  )
}
