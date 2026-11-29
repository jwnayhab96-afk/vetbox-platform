"use client";

import React from "react";
import { QRCodeSVG } from "qrcode.react";
import { PawPrint, ShieldCheck } from "lucide-react";
import { SpeciesIcon } from "@/components/pet/species-icon";

type Props = {
  name: string;
  subtitle?: string;
  idLabel: string;
  qrValue: string;
  photoUrl?: string | null;
  species?: string | null;
  chip?: string | null;
  badge?: string;
  sample?: boolean;
  className?: string;
};

/** بطاقة هوية الحيوان: تدرج غامق، QR حقيقي، علامة مائية، وشريط لامع. */
export function PetIdCard({ name, subtitle, idLabel, qrValue, photoUrl, species, chip, badge = "هوية موثقة", sample, className = "" }: Props) {
  return (
    <div className={`group relative overflow-hidden rounded-[2rem] vb-hero p-5 text-white shadow-2xl shadow-emerald-950/20 ring-1 ring-white/20 ${className}`} dir="rtl">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.35)_1px,transparent_0)] [background-size:16px_16px]" />
      <PawPrint aria-hidden className="pointer-events-none absolute -bottom-10 -start-8 h-56 w-56 -rotate-12 text-white/10" />
      <div aria-hidden className="pointer-events-none absolute -end-10 -top-16 h-48 w-48 rounded-full bg-lime-300/25 blur-3xl" />
      <div aria-hidden className="vb-shine pointer-events-none absolute inset-y-0 -start-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="relative flex items-center justify-between gap-2 text-[11px] font-bold">
        <span className="font-brand tracking-[0.25em] text-white/90">VETBOX</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 ring-1 ring-white/25">
          <ShieldCheck className="h-3.5 w-3.5" /> {sample ? "مثال توضيحي" : badge}
        </span>
      </div>

      <div className="relative mt-4 flex items-center gap-4">
        <div className="relative shrink-0">
          <div className="rounded-[1.6rem] bg-white/70 p-1 shadow-lg shadow-emerald-950/20 ring-1 ring-white/60 dark:bg-white/15 dark:ring-white/25">
            {photoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={photoUrl} alt={name} loading="lazy" decoding="async" className="h-24 w-24 rounded-[1.3rem] object-cover [filter:saturate(1.05)_contrast(0.98)] sm:h-28 sm:w-28" />
            ) : (
              <div className="grid h-24 w-24 place-items-center rounded-[1.3rem] bg-gradient-to-br from-amber-100 to-emerald-100 text-emerald-800 sm:h-28 sm:w-28 dark:from-white/20 dark:to-white/10 dark:text-white"><SpeciesIcon species={species || "dog"} className="h-12 w-12 opacity-80" /></div>
            )}
          </div>
          <span aria-hidden className="absolute -bottom-1.5 -end-1.5 grid h-7 w-7 place-items-center rounded-full bg-primary text-white shadow-md ring-2 ring-white/80"><PawPrint className="h-3.5 w-3.5" /></span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs text-white/70">بطاقة الهوية الطبية</p>
          <h3 className={`break-words font-display font-black leading-tight text-white [overflow-wrap:anywhere] ${name.length > 24 ? "text-xl sm:text-2xl" : name.length > 14 ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"}`}>{name}</h3>
          {subtitle && <p className="mt-0.5 text-sm text-white/80">{subtitle}</p>}
          <p dir="ltr" className="mt-2 inline-block rounded-lg bg-black/25 px-2.5 py-1 text-right font-mono text-[11px] tracking-[0.2em]">{idLabel}</p>
        </div>
      </div>

      <div className="relative mt-4 flex items-center justify-between gap-3 border-t border-white/20 pt-3 text-xs">
        <div className="shrink-0 rounded-2xl bg-white p-1.5 shadow-lg">
          <QRCodeSVG value={qrValue} size={84} level="M" bgColor="#ffffff" fgColor="#053d25" role="img" aria-label={`رمز QR لهوية ${name}`} />
        </div>
        <div className="min-w-0 flex-1 space-y-1 text-end">
          {chip ? <p dir="ltr" className="font-mono text-white/80">{chip}</p> : <p className="text-white/80">امسح الكود لعرض الجواز</p>}
          <p className="font-bold text-white/70">امسح للتحقق</p>
        </div>
      </div>
    </div>
  );
}
