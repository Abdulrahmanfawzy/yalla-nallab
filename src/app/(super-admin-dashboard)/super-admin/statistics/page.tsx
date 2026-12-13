import { StatisticsPageHeader } from "@/components/statistics/statistics-page-header";
import { StatisticsStats } from "@/components/statistics/statistics-stats";
import { BookingsTrendChart } from "@/components/statistics/bookings-trend-chart";
import { SportDonut } from "@/components/statistics/sport-donut";
import { TopVenues } from "@/components/statistics/top-venues";
import { CustomReportForm } from "@/components/statistics/custom-report-form"
import { GeneratedReportsTable } from "@/components/statistics/generated-reports-table"
export default function StatisticsPage() {
  return (
    <div className="flex flex-col gap-5 p-6">
      <StatisticsPageHeader />
      <StatisticsStats />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <BookingsTrendChart />
        <SportDonut />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <CustomReportForm />
        </div>
        <div className="lg:col-span-2">
          <TopVenues />
        </div>
      </div>

      <GeneratedReportsTable />
    </div>
  );
}