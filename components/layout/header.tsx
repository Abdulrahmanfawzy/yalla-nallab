import Image from "next/image"
import Link from "next/link"
import { Bell, ChevronDown, ChevronLeft, Search } from "lucide-react"

type HeaderProps = {
  title: string
}

export function Header({ title }: HeaderProps) {
  return (
    <header className="flex h-[104px] items-center justify-between gap-6 border-b border-line-strong bg-background py-6 pe-6 ps-10">
      {/* breadcrumb + العنوان (يمين في RTL) */}
      <div className="flex flex-col gap-2">
        <nav className="flex items-center gap-1 text-base">
          <Link href="/" className="text-[#D4EBAA]">
            الرئيسية
          </Link>
          <ChevronLeft className="size-5 text-ink-soft" />
          <span className="text-ink-soft">{title}</span>
        </nav>
        <h1 className="text-xl font-semibold text-ink-strong">{title}</h1>
      </div>

      {/* البحث + الإشعارات + البروفايل (شمال في RTL) */}
      <div className="flex items-center gap-4">
        <div className="flex h-[45px] w-[409px] items-center gap-2 rounded-[14px] border-[1.5px] border-line-strong bg-surface px-3">
          <Search className="size-4 shrink-0 text-ink-soft" />
          <input
            type="text"
            placeholder="بحث عام في المنصة ..."
            className="w-full bg-transparent text-base text-ink outline-none placeholder:text-ink-soft"
          />
        </div>

        <button
          type="button"
          aria-label="الإشعارات"
          className="relative flex size-[42px] items-center justify-center rounded-xl border border-line-strong bg-surface"
        >
          <Bell className="size-5" />
          <span className="absolute end-2 top-2 size-[7px] rounded-full bg-[#D4EBAA]" />
        </button>

        <button
          type="button"
          className="flex h-[45px] w-[194px] items-center gap-2 rounded-xl border border-line-strong bg-surface px-[10px] py-[6px]"
        >
          <Image
            src="/avatar.png"
            alt="زينة عصام"
            width={32}
            height={32}
            className="size-8 rounded-full object-cover"
          />
          <div className="flex-1 text-start">
            <p className="text-label-sm font-semibold leading-tight">
              زينة عصام
            </p>
            <p className="text-label-sm leading-tight text-ink-soft">
              المدير الرئيسي
            </p>
          </div>
          <ChevronDown className="size-4 text-ink-soft" />
        </button>
      </div>
    </header>
  )
}