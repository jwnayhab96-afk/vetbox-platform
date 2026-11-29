"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MapPin, Stethoscope, BookOpen, UserRound } from "lucide-react";

const tabs = [
  { href: "/", label: "الرئيسية", icon: Home },
  { href: "/clinics", label: "العيادات", icon: MapPin },
  { href: "/veterinarians", label: "الأطباء", icon: Stethoscope },
  { href: "/learn", label: "المعرفة", icon: BookOpen },
  { href: "/owner/dashboard", label: "حسابي", icon: UserRound },
];

export function MobileTabBar() {
  const pathname = usePathname() || "/";
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <nav
      aria-label="تنقل سريع"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border/70 bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <ul className="grid grid-cols-5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = isActive(tab.href);
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                className={`flex min-h-14 flex-col items-center justify-center gap-1 px-1 py-2 text-[10px] font-bold transition-colors ${
                  active ? "text-primary" : "text-muted-foreground"
                }`}
              >
                <span className={`grid h-8 w-8 place-items-center rounded-xl transition-colors ${active ? "bg-primary/10" : ""}`}>
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <span>{tab.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
