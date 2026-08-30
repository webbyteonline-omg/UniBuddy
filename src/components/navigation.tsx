"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, CalendarCheck, Clock, CheckSquare, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/attendance", label: "Attendance", icon: CalendarCheck },
  { href: "/deadlines", label: "Deadlines", icon: Clock },
  { href: "/todo", label: "Todo", icon: CheckSquare },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Navigation() {
  const pathname = usePathname();

  if (pathname === '/login' || pathname === '/auth') {
    return null;
  }

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 pb-safe bg-surface-container/90 backdrop-blur-xl shadow-[0_-1px_12px_rgba(0,0,0,0.1)]">
      <div className="flex justify-around items-center h-20 px-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center min-w-[64px] h-[48px] gap-1 transition-colors duration-200",
                isActive ? "text-secondary" : "text-on-surface-variant"
              )}
            >
              <Icon
                className={cn("w-6 h-6 transition-transform duration-200", isActive && "scale-110")}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className="text-[12px] font-semibold leading-[16px] tracking-[0.05em] uppercase">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
