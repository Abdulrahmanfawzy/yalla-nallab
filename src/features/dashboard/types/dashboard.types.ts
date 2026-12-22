
export interface DashboardParams {
  from: string;
  to: string;
}

export interface DashboardResponse {
  success: boolean;
  message: string;
  code: string;
  status: number;
  data: DashboardData;
  meta: null;
}

export interface DashboardData {
  generated_at: string;
  period: DashboardPeriod;
  summary: DashboardSummary;
  comparison: DashboardComparison;
  booking_activity: BookingActivity[];
  busy_hours: BusyHour[];
  revenue_trend: RevenueTrend[];
  recent_bookings: RecentBooking[];
}

export interface DashboardPeriod {
  from: string;
  to: string;
  timezone: string;
  days: number;
}

export interface DashboardSummary {
  venues_count: number;
  courts_count: number;
  total_bookings_count: number;
  customers_count: number;
  reviews_count: number;
  average_rating: number;
  bookings_count: number;
  period_customers_count: number;
  today_bookings: number;
  confirmed_count: number;
  completed_count: number;
  pending_count: number;
  cancelled_count: number;
  cancellation_rate: number;
  booked_hours: number;
  revenue: number;
  monthly_revenue: number;
  refunds_total: number;
  currency: string;
}

export interface DashboardComparison {
  previous_period: {
    from: string;
    to: string;
  };
  bookings: ComparisonMetric;
  revenue: ComparisonMetric;
  customers: ComparisonMetric;
}

export interface ComparisonMetric {
  current: number;
  previous: number;
  change_percentage: number | null;
  direction: string;
}

export interface BookingActivity {
  key: string;
  label: string;
  count: number;
}

export interface BusyHour {
  hour: string;
  bookings_count: number;
}

export interface RevenueTrend {
  date: string;
  bookings_count: number;
  revenue: number;
}

export interface RecentBooking {
  id: number;
  booking_code: string;
  customer_id: number;
  customer_name: string;
  court_name: string;
  venue_name: string;
  sport_name: string;
  status: "confirmed" | "completed" | "pending" | "cancelled";
  date: string;
  starts_at: string;
  ends_at: string;
  duration_minutes: number;
  amount: number;
  currency: string;
}
