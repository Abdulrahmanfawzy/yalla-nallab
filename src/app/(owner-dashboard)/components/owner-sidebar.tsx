"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarCheck,
  createLucideIcon,
  LayoutGrid,
  LogOut,
  UserRound,
  WalletMinimal,
} from "lucide-react";

import logo from "@/assets/images/logo.png";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// lucide مفيهاش أيقونة ملعب زي اللي في فيجما، فعملناها بنفس ستايلها
const Pitch = createLucideIcon("pitch", [
  [
    "rect",
    { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "field" },
  ],
  ["path", { d: "M12 4v16", key: "half" }],
  ["circle", { cx: "12", cy: "12", r: "2.5", key: "center" }],
  ["path", { d: "M2 9h4v6H2", key: "right" }],
  ["path", { d: "M22 9h-4v6h4", key: "left" }],
]);

// المسافات بين العناصر مش متساوية في فيجما
const items = [
  {
    label: "لوحة التحكم",
    href: "/owner/dashboard",
    icon: LayoutGrid,
    spacing: "",
  },
  {
    label: "الحجوزات",
    href: "/owner/bookings",
    icon: CalendarCheck,
    spacing: "mt-1.5",
  },
  {
    label: "إدارة الملاعب",
    href: "/owner/pitches/add-new-pitch",
    icon: Pitch,
    spacing: "mt-4.75",
  },
  {
    label: "المدفوعات و الأرباح",
    href: "/owner/earnings",
    icon: WalletMinimal,
    spacing: "mt-4.25",
  },
  {
    label: "الملف الشخصي",
    href: "/owner/profile",
    icon: UserRound,
    spacing: "mt-3",
  },
];

export function OwnerSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-dvh w-61.75 shrink-0 flex-col overflow-y-auto bg-surface-3 ps-8 pe-6 pt-6 lg:flex">
      <div className="flex h-21.5 shrink-0 justify-center pe-2">
        <Image
          src={logo}
          alt="يلا نلعب"
          priority
          className="h-full w-auto object-contain"
        />
      </div>

      {/* 207×343 وتحته الخط الفاصل */}
      <nav
        aria-label="القائمة الجانبية"
        className="-me-4 mt-9.5 h-85.75 shrink-0 border-b border-line-strong"
      >
        <ul className="pe-4">
          {items.map(({ label, href, icon: Icon, spacing }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);

            return (
              <li key={href} className={spacing}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-9.25 items-center gap-2 rounded-lg border-s-2 border-transparent text-[0.9375rem] text-ink transition-colors hover:bg-surface-4/60",
                    active && "border-lime-soft bg-surface-4 px-2"
                  )}
                >
                  <Icon className="size-4.5 shrink-0" aria-hidden />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <Button
        variant="ghost"
        className="mt-8 h-9.25 w-full shrink-0 justify-start gap-2 border-0 px-0.5 text-[0.9375rem] text-danger hover:bg-danger/10 hover:text-danger dark:hover:bg-danger/10"
      >
        <LogOut className="size-4.5" aria-hidden />
        تسجيل الخروج
      </Button>
    </aside>
  );
}
