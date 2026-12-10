import Link from "next/link"
import { Bell, ChevronDown, ChevronLeft, Search } from "lucide-react"

import { Input } from "@/components/ui/input"

type HeaderProps = {
  title: string
  breadcrumb: string
  parent?: string   // ← ضيفي السطر ده
}

export function Header({ title, breadcrumb, parent = "الرئيسية" }: HeaderProps) {   // ← وضيفي parent هنا
  return (
    <header className="flex h-[104px] w-full items-center justify-between gap-4 border-b border-line bg-surface-2 ps-8 pe-8">
      <div className="space-y-1">
        <nav aria-label="breadcrumb" className="flex items-center gap-2 text-sm text-ink-soft">
        <Link href="/" className="text-lime hover:underline">{parent}</Link>
          <ChevronLeft className="size-4" />
          <span>{breadcrumb}</span>
        </nav>
        <h1 className="text-heading-7 text-ink-strong">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        {/* بحث عام: مش فلتر جدول، فمش محتاج يتحط في الـ URL */}
        <div className="relative h-[45px] w-[409px]">
          <Search className="pointer-events-none absolute inset-y-0 start-3 my-auto size-4 text-ink-soft" />
          <Input
            placeholder="بحث عام في المنصة ..."
            className="h-full rounded-xl border-line bg-surface ps-10 text-sm"
          />
        </div>

        <button
          type="button"
          aria-label="الإشعارات"
          className="relative grid size-[42px] place-items-center rounded-xl border border-line bg-surface text-ink"
        >
          <Bell className="size-5" />
          <span className="absolute end-2.5 top-2.5 size-2 rounded-full bg-lime" />
        </button>

        <button
          type="button"
          className="flex h-[45px] items-center gap-3 rounded-xl border border-line bg-surface ps-2 pe-3"
        >
          {/* TODO: صورة المستخدم الحقيقية */}
          <span className="grid size-8 place-items-center rounded-full bg-brand-deep text-sm text-brand-bright">ز</span>
          <span className="text-start leading-tight">
            <span className="block text-sm text-ink-strong">زينة عصام</span>
            <span className="block text-label-xs text-ink-soft">المدير الرئيسي</span>
          </span>
          <ChevronDown className="size-4 text-ink-soft" />
        </button>
      </div>
    </header>
  )
}
