import Image from "next/image"
import Link from "next/link"
import { Bell, ChevronDown, ChevronLeft, Search } from "lucide-react"

type HeaderProps = {
  title: string
}

export function Header({ title }: HeaderProps) {
  return (
    <header className="flex h-26 items-center justify-between gap-48.75 border-y border-e border-line-strong bg-background py-6 ps-6 pe-10">
      <div className="flex flex-col gap-2 w-65.25">
        <nav className="flex items-center gap-1 text-base h-6.25">
          <Link href="/" className="text-[#D4EBAA]">
            الرئيسية
          </Link>
          <ChevronLeft className="size-5 text-ink-soft" />
          <span className="text-ink-soft">{title}</span>
        </nav>
        <h1 className="text-xl font-semibold text-ink-strong w-65.25">{title}</h1>
      </div>

    
      <div className="flex items-center gap-4">
        <div className="flex h-11.25 w-102.25 items-center gap-2 rounded-[14px] border-[1.5px] border-line-strong bg-surface px-3 py-4">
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
          className="relative size-10.5 p-2.5 g-2.5 flex items-center justify-center rounded-xl border border-line-strong bg-surface"
        >
          <span className="absolute inset-s-2.5 top-2 size-1.75 rounded-full bg-[#D4EBAA]" />
          <Bell className="size-5" />
          
        </button>

        <button
          type="button"
          className="flex h-11.25 w-48.5 items-center gap-2 rounded-xl border border-line-strong bg-surface px-2.5 py-1.5"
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
          <ChevronDown className=" size-4 text-ink-soft " />
        </button>
      </div>
    </header>
  )
}