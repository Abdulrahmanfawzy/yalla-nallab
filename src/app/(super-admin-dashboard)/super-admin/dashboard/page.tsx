import type { Metadata } from "next"

import { PageIntro } from "@/features/dashboard/components/page-intro"
import { RecentBookingsTable } from "@/features/dashboard/components/recent-bookings-table"
import { SportsBreakdownCard } from "@/features/dashboard/components/sports-breakdown-card"
import { StatsGrid } from "@/features/dashboard/components/stats-grid"
import { TrendChartCard } from "@/features/dashboard/components/trend-chart-card"
import {
  bookingsBySport,
  bookingsBySportChartOrder,
  superAdminBookingsTrend,
  superAdminStats,
} from "@/features/dashboard/mocks/super-admin"
import { recentBookings } from "@/features/dashboard/mocks/shared"

export const metadata: Metadata = { title: "لوحة التحكم | يلا نلعب" }

export default function SuperAdminDashboardPage() {
  return (
    <>
      <PageIntro
        title="مرحبا بك في يلا نلعب"
        description="نظرة عامة علي أداء المنصة و جميع الانشطة"
      />

      <StatsGrid stats={superAdminStats} />

      <div className="grid gap-6 xl:grid-cols-[647fr_460fr]">
        <TrendChartCard
          title="إتجاه الحجوزات"
          description="إجمالي الحجوزات خلال الفترة المحددة"
          series={superAdminBookingsTrend}
        />
        <SportsBreakdownCard
          title="الحجوزات حسب الرياضة"
          description="توزيع الحجوزات هذا الشهر"
          data={bookingsBySport}
          chartOrder={bookingsBySportChartOrder}
          total="4,820"
          totalLabel="حجز"
        />
      </div>

      <RecentBookingsTable
        bookings={recentBookings}
        viewAllHref="/super-admin/bookings"
      />
    </>
  )
}
