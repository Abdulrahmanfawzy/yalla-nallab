import type { Metadata } from "next"
import { Plus, SlidersHorizontal, Upload } from "lucide-react"

import { Header } from "@/components/layout/header"
import { StatCard } from "@/components/common/stat-card"
import { TablePagination } from "@/components/common/table-pagination"
import { UrlSearchInput } from "@/components/common/url-search-input"
import { Button } from "@/components/ui/button"
import {
  PAYMENT_METHODS,
  PAYMENTS_STATS,
  PAYMENTS_TOTAL,
  SPORTS_EARNINGS,
  getTransactions,
} from "@/features/payments/data"
import { paymentsSearchSchema } from "@/features/payments/schemas/payments-search-schema"
import { PaymentMethodsChart } from "@/features/payments/components/payment-methods-chart"
import { PeriodFilter } from "@/features/payments/components/period-filter"
import { SportsEarningsCard } from "@/features/payments/components/sports-earnings-card"
import { TransactionsTable } from "@/features/payments/components/transactions-table"

export const metadata: Metadata = { title: "المدفوعات و المعاملات | يلا نلعب" }

// الصفحة بتقرأ searchParams مباشرة، فبنوقف التحقق من التنقل الفوري
export const instant = false

type PageProps = {
  // في Next 16 الـ searchParams بقت Promise لازم نعمل لها await
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function PaymentsTransactionsPage({ searchParams }: PageProps) {
  const { q, page, pageSize, period } = paymentsSearchSchema.parse(await searchParams)
  const { rows, total } = getTransactions({ q, page, pageSize })

  return (
    <>
      <Header
        title="المدفوعات و المعاملات"
        parent="الإدارة المالية"
        breadcrumb="المدفوعات و المعاملات"
      />

      <main className="mx-auto w-full max-w-[1193px] space-y-6 ps-8 pe-8 pt-8 pb-8">
        {/* العنوان + الأزرار */}
        <section className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-heading-5 text-ink-strong">مرحبا بك في يلا نلعب</h2>
            <p className="text-sm text-ink-soft">المدفوعات و المعاملات المالية</p>
          </div>

          {/* ترتيب الـ DOM في RTL: أول عنصر = أقصى اليمين */}
          <div className="flex items-center gap-3">
            <PeriodFilter value={period} />
            <Button className="h-10 gap-2 rounded-xl bg-brand px-4 text-sm text-ink-strong hover:bg-brand-hover">
              <Plus className="size-4" />
              إضافة معاملة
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

        {/* الكاردز الأربعة (264×140) */}
        <section className="grid grid-cols-4 gap-6">
          {PAYMENTS_STATS.map((s) => (
            <StatCard key={s.title} {...s} className="h-[140px]" hintClassName="text-lime" />
          ))}
        </section>

        {/* طرق الدفع (flex-1) + أرباح الرياضات (360×400) */}
        <section className="flex gap-6">
          <PaymentMethodsChart total={PAYMENTS_TOTAL} items={PAYMENT_METHODS} />
          <SportsEarningsCard items={SPORTS_EARNINGS} />
        </section>

        {/* السيرش + الجدول */}
        <section className="overflow-hidden rounded-2xl border border-line bg-surface">
          <div className="flex h-[136px] items-center gap-3 ps-6 pe-6">
            <UrlSearchInput placeholder="ابحث باسم الملعب أو رقم المعاملة..." />
            <Button
              variant="outline"
              className="h-14 shrink-0 gap-2 rounded-xl border-line bg-surface-2 px-6 text-sm text-ink"
            >
              <SlidersHorizontal className="size-5" />
              فلاتر
            </Button>
          </div>

          <div className="border-t border-line p-6">
            <TransactionsTable rows={rows} />
          </div>
        </section>

        <TablePagination total={total} page={page} pageSize={pageSize} />
      </main>
    </>
  )
}