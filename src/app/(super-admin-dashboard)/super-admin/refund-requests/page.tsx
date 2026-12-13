import type { Metadata } from "next";
import { Plus, SlidersHorizontal, Upload } from "lucide-react";

import { Header } from "@/components/layout/header";
import { StatCard } from "@/components/common/stat-card";
import { TablePagination } from "@/components/common/table-pagination";
import { UrlSearchInput } from "@/components/common/url-search-input";
import { Button } from "@/components/ui/button";
import { PeriodFilter } from "@/features/payments/components/period-filter";
import { TransactionsTable } from "@/features/payments/components/transactions-table";
import {
  REFUNDS_DISTRIBUTION,
  REFUNDS_STATS,
  getRefundRequests,
} from "@/features/refunds/data";
import { refundsSearchSchema } from "@/features/refunds/schemas/refunds-search-schema";
import { RefundDistributionCard } from "@/features/refunds/components/refund-distribution-card";

export const metadata: Metadata = { title: "طلبات الاسترداد | يلا نلعب" };

// الصفحة بتقرأ searchParams مباشرة، فبنوقف التحقق من التنقل الفوري
export const instant = false;

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function RefundRequestsPage({ searchParams }: PageProps) {
  const { q, page, pageSize, period } = refundsSearchSchema.parse(
    await searchParams,
  );
  const { rows, total } = getRefundRequests({ q, page, pageSize });

  return (
    <>
      <main className="mx-auto w-full max-w-[1193px] space-y-6 ps-8 pe-8 pt-8 pb-8">
        {/* title and cards (1129×64) */}
        <section className="flex h-16 items-center justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-heading-5 text-ink-strong">
              مرحبا بك في يلا نلعب
            </h2>
            <p className="text-sm text-ink-soft">طلبات الاسترداد</p>
          </div>

          <div className="flex items-center gap-3">
            <PeriodFilter value={period} />
            <Button className="h-10 gap-2 rounded-xl bg-brand px-4 text-sm text-ink-strong hover:bg-brand-hover">
              <Plus className="size-4" />
              إضافة طلب
            </Button>
            <Button
              variant="outline"
              className="h-10 gap-2 rounded-xl border-line-brand bg-transparent px-4 text-sm text-brand-bright"
            >
              <Upload className="size-4" />
              تصدير البيانات
            </Button>
          </div>
        </section>

        {/* 4 cards */}
        <section className="grid grid-cols-4 gap-6">
          {REFUNDS_STATS.map((s) => (
            <StatCard
              key={s.title}
              {...s}
              className="h-[140px]"
              hintClassName="text-lime"
            />
          ))}
          <RefundDistributionCard {...REFUNDS_DISTRIBUTION} />
        </section>

        {/* search bar and table */}
        <section className="flex min-h-[715px] flex-col overflow-hidden rounded-2xl border border-line bg-surface">
          <div className="flex h-[136px] shrink-0 items-center gap-3 ps-6 pe-6">
            <UrlSearchInput placeholder="ابحث باسم الملعب أو رقم الطلب..." />
            <Button
              variant="outline"
              className="h-12 shrink-0 gap-2 rounded-xl border-line bg-surface-2 px-5 text-sm text-ink"
            >
              <SlidersHorizontal className="size-4" />
              فلاتر
            </Button>
          </div>

          <div className="flex-1 border-t border-line p-6">
            <TransactionsTable rows={rows} />
          </div>
        </section>

        <TablePagination total={total} page={page} pageSize={pageSize} />
      </main>
    </>
  );
}
