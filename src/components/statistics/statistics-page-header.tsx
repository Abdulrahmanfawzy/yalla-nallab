import Link from "next/link";

export function StatisticsPageHeader() {
  return (
    <div className="flex flex-col gap-1">
      <h1 className="text-heading-lg text-ink font-bold">الإحصائيات</h1>
      <nav aria-label="مسار الصفحة" className="text-ink-soft flex items-center gap-1 text-sm">
        <Link href="/dashboard" className="hover:text-ink transition-colors">
          لوحة التحكم
        </Link>
        <span aria-hidden>/</span>
        <span className="text-ink">الإحصائيات</span>
      </nav>
    </div>
  );
}