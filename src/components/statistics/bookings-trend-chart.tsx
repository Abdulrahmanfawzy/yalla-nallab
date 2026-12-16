import { BOOKINGS_TREND } from "./data"

const W = 600;
const H = 220;
const PAD = { top: 16, right: 12, bottom: 28, left: 12 };

function buildPaths(values: number[]) {
  const max = Math.max(...values) * 1.1;
  const stepX = (W - PAD.left - PAD.right) / (values.length - 1);
  // RTL: first month on the right side of the chart
  const pts = values.map((v, i) => ({
    x: W - PAD.right - i * stepX,
    y: PAD.top + (1 - v / max) * (H - PAD.top - PAD.bottom),
  }));
  let line = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const cur = pts[i];
    const cx = (prev.x + cur.x) / 2;
    line += ` C ${cx} ${prev.y}, ${cx} ${cur.y}, ${cur.x} ${cur.y}`;
  }
  const base = H - PAD.bottom;
  const area = `${line} L ${pts[pts.length - 1].x} ${base} L ${pts[0].x} ${base} Z`;
  return { line, area, pts };
}

export function BookingsTrendChart() {
  const { values, labels, total, growth } = BOOKINGS_TREND;
  const { line, area, pts } = buildPaths(values);

  return (
    <section className="bg-surface-2 border-line flex flex-col gap-4 rounded-xl border p-5">
      <header className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-ink text-lg font-bold">اتجاه الحجوزات</h2>
          <p className="text-ink-soft text-sm">إجمالي الحجوزات خلال الفترة المحددة</p>
        </div>
        <select
          aria-label="الفترة"
          defaultValue="year"
          className="bg-surface-3 border-line text-ink rounded-lg border px-3 py-1.5 text-sm"
        >
          <option value="week">أسبوعي</option>
          <option value="month">شهري</option>
          <option value="year">سنوي</option>
        </select>
      </header>

      <p className="text-ink flex items-baseline gap-2 text-2xl font-bold tabular-nums">
        {total}
        <span className="text-lime text-sm font-medium">{growth}</span>
      </p>

      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="رسم بياني لاتجاه الحجوزات" className="h-56 w-full">
        <defs>
          <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-lime)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--color-lime)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((r) => (
          <line
            key={r}
            x1={PAD.left}
            x2={W - PAD.right}
            y1={PAD.top + r * (H - PAD.top - PAD.bottom)}
            y2={PAD.top + r * (H - PAD.top - PAD.bottom)}
            className="stroke-line"
            strokeDasharray="3 5"
          />
        ))}
        <path d={area} fill="url(#trendFill)" />
        <path d={line} fill="none" className="stroke-lime" strokeWidth={2.5} strokeLinecap="round" />
        {pts.map((p, i) => (
          <text key={labels[i]} x={p.x} y={H - 8} textAnchor="middle" className="fill-ink-soft" fontSize={10}>
            {labels[i]}
          </text>
        ))}
      </svg>
    </section>
  );
}