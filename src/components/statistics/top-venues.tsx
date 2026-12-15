import { TOP_VENUES } from "./data";

export function TopVenues() {
  const max = Math.max(...TOP_VENUES.map((v) => v.bookings));
  return (
    <section className="bg-surface-2 border-line flex flex-col gap-4 rounded-xl border p-5">
      <h2 className="text-ink text-lg font-bold">أفضل الملاعب أداءً</h2>
      <ul className="flex flex-col gap-4">
        {TOP_VENUES.map((v) => (
          <li key={v.name} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink">{v.name}</span>
              <span className="text-ink-soft tabular-nums">{v.bookings} حجز</span>
            </div>
            <div className="bg-surface-3 h-2 overflow-hidden rounded-full" role="presentation">
              <div className="bg-lime h-full rounded-full" style={{ width: `${(v.bookings / max) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}