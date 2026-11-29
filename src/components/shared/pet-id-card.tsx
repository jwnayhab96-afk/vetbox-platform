"use client";

import React from "react";
import { QRCodeSVG } from "qrcode.react";
import { PawPrint, ShieldCheck } from "lucide-react";

type Props = {
  name: string;
  subtitle?: string;
  idLabel: string;
  qrValue: string;
  photoUrl?: string | null;
  chip?: string | null;
  badge?: string;
  sample?: boolean;
  className?: string;
};

/** بطاقة هوية الحيوان: تدرج غامق، QR حقيقي، علامة مائية، وشريط لامع. */
export function PetIdCard({ name, subtitle, idLabel, qrValue, photoUrl, chip, badge = "هوية موثقة", sample, className = "" }: Props) {
  return (
    <div className={`group relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-500 via-emerald-700 to-emerald-950 p-5 text-white shadow-2xl shadow-emerald-950/40 ring-1 ring-white/20 ${className}`} dir="rtl">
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
        <div className="min-w-0 flex-1">
          <p className="text-xs text-white/70">بطاقة الهوية الطبية</p>
          <h3 className="truncate font-display text-4xl font-black leading-tight text-white">{name}</h3>
          {subtitle && <p className="mt-0.5 text-sm text-white/80">{subtitle}</p>}
          <p dir="ltr" className="mt-3 inline-block rounded-lg bg-black/25 px-2.5 py-1 text-right font-mono text-[11px] tracking-[0.2em]">{idLabel}</p>
        </div>
        <div className="shrink-0 rounded-2xl bg-white p-2 shadow-xl">
          <QRCodeSVG value={qrValue} size={104} level="M" bgColor="#ffffff" fgColor="#053d25" role="img" aria-label={`رمز QR لهوية ${name}`} />
        </div>
      </div>

      <div className="relative mt-4 flex items-center justify-between gap-3 border-t border-white/20 pt-3 text-xs">
        <span className="flex items-center gap-2 text-white/80">
          {photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photoUrl} alt="" className="h-7 w-7 rounded-full object-cover ring-2 ring-white/50" />
          ) : (
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20"><PawPrint className="h-4 w-4" /></span>
          )}
          {chip ? <span dir="ltr" className="font-mono">{chip}</span> : <span>امسح الكود لعرض الجواز</span>}
        </span>
        <span className="text-white/70">امسح للتحقق</span>
      </div>
    </div>
  );
}
