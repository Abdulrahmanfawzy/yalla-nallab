"use client";

import { useState } from "react";
import { REPORT_FORMATS, REPORT_PERIODS, REPORT_TYPES } from "./reports-data"

function Field({ label, id, options, value, onChange }: {
  label: string;
  id: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-ink text-sm">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-surface-3 border-line text-ink focus-visible:ring-brand-bright h-11 rounded-lg border px-3 text-sm outline-none focus-visible:ring-2"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

export function CustomReportForm() {
  const [type, setType] = useState(REPORT_TYPES[0]);
  const [period, setPeriod] = useState(REPORT_PERIODS[0]);
  const [format, setFormat] = useState(REPORT_FORMATS[0]);
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    try {
      // TODO: replace with your API call
      // await fetch("/api/v1/reports", { method: "POST", body: JSON.stringify({ type, period, format }) });
      await new Promise((r) => setTimeout(r, 600));
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="bg-surface-2 border-line flex flex-col gap-5 rounded-xl border p-6">
      <header>
        <h2 className="text-ink text-xl font-bold">إنشاء تقرير مخصص</h2>
        <p className="text-ink-soft mt-1 text-sm">اختر النوع والفترة والصيغة ثم أنشئ التقرير</p>
      </header>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Field id="report-type" label="نوع التقرير" options={REPORT_TYPES} value={type} onChange={setType} />
          <Field id="report-period" label="الفترة" options={REPORT_PERIODS} value={period} onChange={setPeriod} />
          <Field id="report-format" label="الصيغة" options={REPORT_FORMATS} value={format} onChange={setFormat} />
        </div>
        <button
          type="submit"
          disabled={pending}
          className="bg-brand hover:bg-brand-bright text-ink h-10 self-start rounded-lg px-8 text-sm font-semibold transition-colors disabled:opacity-60"
        >
          {pending ? "جارٍ الإنشاء..." : "إنشاء"}
        </button>
      </form>
    </section>
  );
}