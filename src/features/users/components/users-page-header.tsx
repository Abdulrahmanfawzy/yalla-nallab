import { FolderUp } from "lucide-react"

import { PageIntro } from "@/features/dashboard/components/page-intro"

export function UsersPageHeader() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <PageIntro
        title="مرحبا بك في يلا نلعب"
        description="عرض وإدارة جميع المستخدمين المسجلين في التطبيق."
      />

      <button
        type="button"
        className="flex h-12 w-50 items-center justify-center gap-2 rounded-[14px] bg-primary p-2.5 text-base font-medium text-ink transition-colors hover:bg-brand-hover"
      >
        <FolderUp className="size-5" aria-hidden />
        تصدير البيانات
      </button>
    </div>
  )
}
