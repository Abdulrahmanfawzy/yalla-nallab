import { getAllBookings } from "@/api/getAllBookings";
import { BookingList } from "@/features/booking/components/booking-list";
import { PageActions } from "@/features/booking/components/page-actions";
import { StatsCards } from "@/features/booking/components/stats-cards";
import type { RawParams } from "@/features/booking/filters";

type PageProps = {
  searchParams: Promise<RawParams>;
};

export default async function BookingPage({ searchParams }: PageProps) {
  const bookings = await getAllBookings();
  console.log("bookings", bookings);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 ">
        <div className="flex flex-col g-4 ">
          <h2 className="text-heading-6">مرحبا بك في يلا نلعب</h2>
          <p className="mt-1 text-label-md text-muted-foreground">
            متابعة وإدارة جميع حجوزات المستخدمين والملاعب على منصة يلا نلعب.
          </p>
        </div>
        <PageActions />
      </div>
      <StatsCards />
      <BookingList searchParams={searchParams} />
    </div>
  );
}
