import React from "react";
import { PawPrint } from "lucide-react";

type Props = {
  eyebrow?: React.ReactNode;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
  className?: string;
  as?: "h1" | "h2";
};

/** هيرو غامق موحد لصفحات القوائم: تدرج، نقط، علامة مائية، وعنوان كبير. */
export function PageHero({ eyebrow, title, subtitle, children, className = "", as: Tag = "h1" }: Props) {
  return (
    <div className={`relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-500 via-emerald-700 to-emerald-950 p-6 text-right text-white shadow-2xl shadow-emerald-950/30 sm:p-10 ${className}`}>
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.4)_1px,transparent_0)] [background-size:16px_16px]" />
      <PawPrint aria-hidden className="pointer-events-none absolute -bottom-12 -start-10 h-56 w-56 -rotate-12 text-white/10 sm:h-72 sm:w-72" />
      <div aria-hidden className="pointer-events-none absolute -end-12 -top-20 h-56 w-56 rounded-full bg-lime-300/25 blur-3xl" />
      <div className="relative max-w-2xl space-y-3">
        {eyebrow && <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold ring-1 ring-white/25">{eyebrow}</div>}
        <Tag className="font-display text-4xl font-black leading-[1.1] text-white sm:text-6xl">{title}</Tag>
        {subtitle && <p className="text-sm leading-relaxed text-white/85 sm:text-lg">{subtitle}</p>}
        {children}
      </div>
    </div>
  );
}
