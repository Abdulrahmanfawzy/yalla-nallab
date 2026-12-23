import {
  CalendarCheck,
  Goal,
  PiggyBank,
  Star,
} from "lucide-react";

import type { StatItem } from "../types";
import type {
  DashboardSummary,
  DashboardComparison,
} from "../types/dashboard.types";
import type { TrendSeries } from "../types"
import type { RevenueTrend } from "../types/dashboard.types"
import type { BreakdownItem } from "../types"
import type { BookingActivity } from "../types/dashboard.types"
import type { BookingRow } from "../types"
import type { RecentBooking } from "../types/dashboard.types"


function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

function formatCurrency(value: number) {
  return `${formatNumber(value)} ج.م`;
}

function getComparisonHint(
  percentage: number | null,
) {
  if (percentage === null) {
    return "لا توجد مقارنة للفترة السابقة";
  }

  const sign = percentage > 0 ? "+" : "";

  return `${sign}${percentage}% عن الفترة السابقة`;
}

export function mapDashboardStats(
  summary: DashboardSummary,
  comparison: DashboardComparison,
): StatItem[] {
  return [
    {
      id: "revenue",
      label: "إجمالي إيرادات الملاعب",
      value: formatCurrency(summary.revenue),
      hint: getComparisonHint(
        comparison.revenue.change_percentage,
      ),
      icon: PiggyBank,
      tone: "brand",
    },
    {
      id: "bookings",
      label: "حجوزات الفترة",
      value: formatNumber(summary.bookings_count),
      hint: getComparisonHint(
        comparison.bookings.change_percentage,
      ),
      icon: CalendarCheck,
      tone: "amber",
    },
    {
      id: "pitches",
      label: "إجمالي الملاعب",
      value: formatNumber(summary.venues_count),
      hint: "عدد الملاعب المسجلة",
      icon: Goal,
      tone: "lime",
    },
    {
      id: "rating",
      label: "تقييم الملاعب",
      value: `${summary.average_rating} / 5`,
      valueDir: "ltr",
      hint: "متوسط تقييم الملاعب",
      icon: Star,
      tone: "brand",
    },
  ];
}





export function mapRevenueTrend(
  revenueTrend: RevenueTrend[],
  summaryRevenue: number,
): TrendSeries {
  return {
    total: formatCurrency(summaryRevenue),
    change: "",
    points: revenueTrend.map((item) => ({
      label: new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        timeZone: "UTC",
      }).format(new Date(`${item.date}T00:00:00Z`)),
      value: item.revenue,
    })),
  }
}

export function mapBookingActivity(
  activity: BookingActivity[],
): BreakdownItem[] {
  const colors: Record<string, string> = {
    confirmed: "#84CC16",
    completed: "#22C55E",
    pending: "#F59E0B",
    cancelled: "#EF4444",
  }

  return activity.map((item) => ({
    id: item.key,
    label: item.label,
    value: item.count,
    color: colors[item.key] ?? "#94A3B8",
  }))
}


export function mapRecentBookings(
  bookings: RecentBooking[],
): BookingRow[] {
  return bookings.map((booking) => ({
    id: String(booking.id),
    code: booking.booking_code,
    user: booking.customer_name,
    pitch: booking.court_name,
    date: booking.date,
    sport: booking.sport_name,
    amount: formatCurrency(booking.amount),
    status:
      booking.status === "confirmed"
        ? "pending"
        : booking.status,
  }))
}