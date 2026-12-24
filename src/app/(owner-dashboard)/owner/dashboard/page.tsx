import type { Metadata } from "next"

import { BookingStatusCard } from "@/features/dashboard/components/booking-status-card"
import { PageIntro } from "@/features/dashboard/components/page-intro"
import { RecentBookingsTable } from "@/features/dashboard/components/recent-bookings-table"
import { StatsGrid } from "@/features/dashboard/components/stats-grid"
import { TrendChartCard } from "@/features/dashboard/components/trend-chart-card"
import { DateRangeFilter } from "@/features/dashboard/components/date-range-filter";
import { getOwnerDashboard } from "@/features/dashboard/api/dashboard.api";
import { mapDashboardStats,  mapRevenueTrend,  mapBookingActivity,  mapRecentBookings,
} from "@/features/dashboard/utils/dashboard-mappers";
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
      <StatsGrid stats={mapDashboardStats(data.summary,data.comparison)} />

      <div className="grid gap-6 xl:grid-cols-[647fr_460fr]">
        <TrendChartCard
          title="إيرادات الملاعب"
          description="تطور إيرادات حجوزات ملاعبك الشهرية بالجنيه المصري"
          series={mapRevenueTrend(data.revenue_trend,data.summary.revenue)}
          showYAxis
        
          yFormat="thousands"
        />
        <BookingStatusCard
          title="نشاط الحجوزات"
          description="توزيع حالات الحجوزات في ملاعبك"
          data={mapBookingActivity(data.booking_activity)}
          
          total={String(data.summary.bookings_count)}
          totalLabel="حجز"
        />
      </div>

      <RecentBookingsTable
        bookings={mapRecentBookings(data.recent_bookings)}
        viewAllHref="/owner/bookings"
      />
    </>
  )
}
