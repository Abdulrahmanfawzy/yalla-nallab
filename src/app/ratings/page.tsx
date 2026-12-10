import type { Metadata } from "next"
import { Plus, FolderOutput } from "lucide-react"
import { Sidebar } from "@/components/rating&/sidebar"
import { Topbar } from "@/components/rating&/topbar"
import { StatCards } from "@/components/rating&/stat-cards"
import { RatingsTable } from "@/components/rating&/rating-table"

export const metadata: Metadata = {
  title: "التقييمات و البلاغات | يلا نلعب",
}

export default function RatingsPage() {
  return (
    <div className="flex min-h-screen bg-surface text-ink">
      {/* First child sits on the right because the page is dir="rtl" */}
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />

        <main className="flex flex-col gap-6 p-6">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold">مرحبا بك في يلا نلعب</h2>
              <p className="mt-1 text-sm text-ink-soft">عرض تفاصيل التقييمات و البلاغات</p>
            </div>

            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-bright">
                <Plus className="size-4" /> إضافة تقييم
              </button>
              <button className="flex items-center gap-2 rounded-lg border border-brand/60 px-5 py-2.5 text-sm text-brand-bright hover:bg-brand/10">
                <FolderOutput className="size-4" /> تصدير البيانات
              </button>
            </div>
          </header>

          <StatCards />
          <RatingsTable />
        </main>
      </div>
    </div>
  )
}