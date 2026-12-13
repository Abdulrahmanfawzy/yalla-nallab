import Link from "next/link";
import { ArrowLeft, Download, RotateCcw } from "lucide-react";
import { GENERATED_REPORTS, STATUS_META, type GeneratedReport } from "./reports-data"

const HEAD = ["رقم التقرير", "اسم التقرير", "الفترة", "أنشئ بواسطة", "الحالة", "طريقة التحميل"];

function ActionCell({ report }: { report: GeneratedReport }) {
  // TODO: wire onClick (download / retry) from a small client component or server action
  if (report.action === "retry") {
    return (
      <button type="button" className="text-ink-soft hover:text-ink flex items-center gap-1.5 transition-colors">
        <RotateCcw className="size-4" aria-hidden />
        إعادة
      </button>
    );
  }
  return (
    <button
      type="button"
      disabled={report.status !== "completed"}
      aria-label={`تحميل ${report.name} بصيغة ${report.action}`}
      className="text-ink-soft hover:text-ink flex items-center gap-1.5 transition-colors disabled:cursor-not-allowed disabled:opacity-50"
    >
      <Download className="size-4" aria-hidden />
      {report.action}
    </button>
  );
}

export function GeneratedReportsTable() {
  return (
    <section className="bg-surface-2 border-line flex flex-col gap-4 rounded-xl border p-6">
      <header className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-ink text-xl font-bold">التقارير المنشأة</h2>
          <p className="text-ink-soft mt-1 text-sm">آخر التقارير التي تم إنشاؤها من لوحة التحكم</p>
        </div>
        <Link
          href="/dashboard/reports/all"
          className="text-brand-bright flex items-center gap-1 text-sm hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden />
          عرض الكل
        </Link>
      </header>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="text-ink-soft border-line border-b">
              {HEAD.map((h) => (
                <th key={h} scope="col" className="px-3 py-3 text-start font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {GENERATED_REPORTS.map((r, i) => {
              const status = STATUS_META[r.status];
              return (
                <tr key={i} className="border-line text-ink border-b last:border-0">
                  <td className="text-lime px-3 py-5 tabular-nums">{r.id}</td>
                  <td className="px-3 py-5">{r.name}</td>
                  <td className="text-ink-soft px-3 py-5">{r.period}</td>
                  <td className="px-3 py-5">{r.createdBy}</td>
                  <td className="px-3 py-5">
                    <span className={`rounded-full px-4 py-1 text-xs font-medium ${status.className}`}>
                      {status.label}
                    </span>
                  </td>
                  <td className="px-3 py-5">
                    <ActionCell report={r} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}