"use client";

import { usePathname } from "next/navigation";

/** بيعيد تشغيل أنيميشن الدخول مع كل تغيير صفحة (الأنيميشن نفسه CSS ومحترم لـ reduced-motion). */
export function PageEnter({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="vb-page pb-16 md:pb-0">
      {children}
    </div>
  );
}
