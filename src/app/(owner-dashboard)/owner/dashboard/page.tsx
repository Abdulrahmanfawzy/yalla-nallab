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
import { DateRangeFilter } from "@/features/dashboard/components/date-range-filter";
import { getOwnerDashboard } from "@/features/dashboard/api/dashboard.api";

export const metadata: Metadata = { title: "لوحة التحكم | يلا نلعب" }

type Props = {
  searchParams: Promise<{
    from?: string;
    to?: string;
  }>;
};

export default async function OwnerDashboardPage({ searchParams }: Props) {
   const params = await searchParams;
  
  const from = params.from || "2026-12-01";
  const to = params.to || "2026-12-19";

  const dashboard = await getOwnerDashboard({ from, to });
  const data = dashboard.data;
  return (
    <>
      
  <div className="flex justify-between items-center  flex-wrap">
<PageIntro
        title="مرحبا بك في يلا نلعب"
        description="نظرة عامة علي أداء المنصة و جميع الانشطة"
      />
      <DateRangeFilter/>
  </div>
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
