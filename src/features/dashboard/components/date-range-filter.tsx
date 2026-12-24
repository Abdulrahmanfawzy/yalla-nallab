
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export function DateRangeFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [from, setFrom] = useState(
    searchParams.get("from") || "2026-12-01"
  );

  const [to, setTo] = useState(
    searchParams.get("to") || "2026-12-19"
  );

  function handleApply() {
    if (!from || !to || from > to) return;

    const params = new URLSearchParams(searchParams.toString());
    params.set("from", from);
    params.set("to", to);

    router.push(`?${params.toString()}`);
  }

  return (
    <div className="flex flex-wrap items-end gap-3" dir="rtl">
      <div className="flex flex-col gap-2">
        <label htmlFor="from">من تاريخ</label>
        <input
          id="from"
          type="date"
          value={from}
          max={to}
          onChange={(event) => setFrom(event.target.value)}
          className="rounded-lg border p-2"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="to">إلى تاريخ</label>
        <input
          id="to"
          type="date"
          value={to}
          min={from}
          onChange={(event) => setTo(event.target.value)}
          className="rounded-lg border p-2"
        />
      </div>

      <button
        type="button"
        onClick={handleApply}
        disabled={!from || !to || from > to}
        className="rounded-lg bg-primary px-5 py-2 text-white disabled:opacity-50"
      >
        تطبيق
      </button>
    </div>
  );
}
