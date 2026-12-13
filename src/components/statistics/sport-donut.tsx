import { SPORT_SHARE } from "./data";

const R = 42;
const C = 2 * Math.PI * R;

export function SportDonut() {
  const { items, total } = SPORT_SHARE;
  let offset = 0;

  return (
    <section className="bg-surface-2 border-line flex flex-col gap-4 rounded-xl border p-5">
      <header>
        <h2 className="text-ink text-lg font-bold">الحجوزات حسب الرياضة</h2>
        <p className="text-ink-soft text-sm">توزيع الحجوزات عند الشهر</p>
      </header>

      <div className="flex flex-1 flex-wrap items-center justify-around gap-6">
        <div className="relative size-44">
          <svg viewBox="0 0 100 100" className="size-full -rotate-90" role="img" aria-label="توزيع الحجوزات حسب الرياضة">
            <circle cx="50" cy="50" r={R} fill="none" className="stroke-surface-3" strokeWidth={14} />
            {items.map((it) => {
              const len = (it.value / 100) * C;
              const el = (
                <circle
                  key={it.label}
                  cx="50"
                  cy="50"
                  r={R}
                  fill="none"
                  className={it.stroke}
                  strokeWidth={14}
                  strokeDasharray={`${len} ${C - len}`}
                  strokeDashoffset={-offset}
                />
              );
              offset += len;
              return el;
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-ink text-xl font-bold tabular-nums">{total}</span>
            <span className="text-ink-soft text-xs">حجز</span>
          </div>
        </div>

        <ul className="flex flex-col gap-3">
          {items.map((it) => (
            <li key={it.label} className="flex items-center gap-3 text-sm">
              <span className={`size-2.5 rounded-full ${it.dot}`} aria-hidden />
              <span className="text-ink w-20">{it.label}</span>
              <span className="text-ink-soft tabular-nums">{it.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}