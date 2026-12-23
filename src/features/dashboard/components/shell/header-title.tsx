// "use client"

// import { ChevronLeft } from "lucide-react"
// import Link from "next/link"
// import { usePathname } from "next/navigation"

// import { navByRole } from "../../config/nav"
// import type { DashboardRole } from "../../types"

// type HeaderTitleProps = {
//   role: DashboardRole
//   showBreadcrumb: boolean
// }

// export function HeaderTitle({ role, showBreadcrumb }: HeaderTitleProps) {
//   const pathname = usePathname()

//   const items = navByRole[role].flatMap((group) => group.items)
//   const home = items[0]
//   const current =
//     items.find(
//       (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
//     ) ?? home

//   return (
//     <div className="flex shrink-0 flex-col gap-2">
//       {showBreadcrumb && (
//         <nav aria-label="مسار التنقل" className="flex items-center gap-1 text-base">
//           <Link href={home.href} className="text-lime-soft">
//             الرئيسية
//           </Link>
//           <ChevronLeft className="size-5 text-ink-soft" aria-hidden />
//           <span className="text-ink-soft">{current.label}</span>
//         </nav>
//       )}

//       <h1 className="text-xl font-semibold text-ink-strong">{current.label}</h1>
//     </div>
//   )
// }


"use client"

import { ChevronLeft } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { navByRole } from "../../config/nav"
import type { DashboardRole } from "../../types"

type HeaderTitleProps = {
  role: DashboardRole
  showBreadcrumb: boolean
}

export function HeaderTitle({ role, showBreadcrumb }: HeaderTitleProps) {
  const pathname = usePathname()
console.log("pathname:", pathname)
  const items = navByRole[role].flatMap((group) => group.items)

  // const home = items[0]
  const homeHref = "/owner/dashboard"

  const current = items.find(
    (item) =>
      pathname === item.href ||
      pathname.startsWith(`${item.href}/`),
  )

  const currentLabel = current?.label || "لوحة التحكم"

  return (
    <div className="flex shrink-0 flex-col gap-2">
      {showBreadcrumb && (
        <nav
          aria-label="مسار التنقل"
          className="flex w-max shrink-0 items-center gap-1 whitespace-nowrap text-base"
        >
          <Link href={homeHref} className="text-lime">
            الرئيسية
          </Link>

          <ChevronLeft className="size-5 text-ink" aria-hidden />

          <span className="text-ink">
            {currentLabel}
          </span>
        </nav>
      )}

      <h1 className="text-xl font-semibold text-ink-strong">
        {currentLabel}
      </h1>
    </div>
  )
}