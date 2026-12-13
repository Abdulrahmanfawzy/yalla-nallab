import type { Metadata } from "next";
import { SlidersHorizontal, Upload } from "lucide-react";

import { Header } from "@/components/layout/header";
import { StatCard } from "@/components/common/stat-card";
import { TablePagination } from "@/components/common/table-pagination";
import { UrlSearchInput } from "@/components/common/url-search-input";
import { Button } from "@/components/ui/button";
import {
  MATCHES_STATS,
  getJoinRequests,
  getMatches,
} from "@/features/matches/data";
import { matchesSearchSchema } from "@/features/matches/schemas/matches-search-schema";
import { MatchesTable } from "@/features/matches/components/matches-table";
import { JoinRequestsTable } from "@/features/matches/components/join-requests-table";
import { MatchesTabs } from "@/features/matches/components/matches-tabs";
import { TeamsGrid } from "@/features/matches/components/teams-grid";

export const metadata: Metadata = {
  title: "إدارة المباريات و الفرق | يلا نلعب",
};

// الصفحة بتقرأ searchParams مباشرة، فبنوقف التحقق من التنقل الفوري
export const instant = false;

type PageProps = {
  // في Next 16 الـ searchParams بقت Promise لازم نعمل لها await
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function MatchesTeamsPage({ searchParams }: PageProps) {
  const { tab, q, page, pageSize } = matchesSearchSchema.parse(
    await searchParams,
  );
  const { rows, total } = getMatches({ q, page, pageSize });
  const requests = getJoinRequests({ q, page, pageSize });

  return (
    <>
      <main className="mx-auto w-full max-w-[1193px] space-y-6 ps-8 pe-8 pt-8 pb-8">
        {/* العنوان + زر التصدير (200×48) */}
        <section className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-heading-5 text-ink-strong">
              مرحبا بك في يلا نلعب
            </h2>
            <p className="text-sm text-ink-soft">
              إدارة ومتابعة المباريات المفتوحة والفرق واللاعبين المشاركين على
              منصة يلا نلعب.
            </p>
          </div>
          <Button className="h-12 w-[200px] rounded-xl bg-brand text-button-sm hover:bg-brand-hover">
            <Upload className="size-5" />
            تصدير البيانات
          </Button>
        </section>

        {/* الكاردز الأربعة (264×134) */}
        <section className="grid grid-cols-4 gap-6">
          {MATCHES_STATS.map((s) => (
            <StatCard key={s.title} {...s} />
          ))}
        </section>

        {/* منطقة السيرش (136) + التابز (50) + الجدول */}
        <section className="overflow-hidden rounded-2xl border border-line bg-surface">
          <div className="flex h-[136px] items-center gap-3 ps-6 pe-6">
            <UrlSearchInput
              key={tab}
              placeholder={
                tab === "requests"
                  ? "ابحث باسم اللاعب أو الفريق أو المباراة..."
                  : "ابحث برقم المباراة أو اسم الفريق أو الملعب..."
              }
            />
            <Button
              variant="outline"
              className="h-14 shrink-0 gap-2 rounded-xl border-line bg-surface-2 px-6 text-sm text-ink"
            >
              <SlidersHorizontal className="size-5" />
              فلاتر
            </Button>
          </div>

          <MatchesTabs value={tab} />

          <div className="p-6">
            {tab === "matches" && <MatchesTable rows={rows} />}
            {tab === "teams" && <TeamsGrid />}
            {tab === "requests" && <JoinRequestsTable rows={requests.rows} />}
          </div>
        </section>

        {tab === "matches" && (
          <TablePagination total={total} page={page} pageSize={pageSize} />
        )}
        {tab === "requests" && (
          <TablePagination
            total={requests.total}
            page={page}
            pageSize={pageSize}
          />
        )}
      </main>
    </>
  );
}
