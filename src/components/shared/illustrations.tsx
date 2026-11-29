import React from "react";

/**
 * مجموعة رسوم SVG موحدة بهوية فيت بوكس: أخضر + كريمي دافي، وتشتغل في الفاتح والداكن.
 * كلها inline، من غير صور خارجية، ومتزينة بألوان الهوية (primary / card) عشان تتبدل مع الثيم.
 * رسوم توضيحية بس: مفيش وجوه حقيقية ولا صور عيادات أو دكاترة.
 */

type ArtProps = { className?: string };

const FUR = "fill-amber-200";
const FUR_DARK = "fill-amber-400";
const INK = "fill-emerald-950";

function Wrap({ children, className = "", viewBox = "0 0 240 160" }: { children: React.ReactNode; className?: string; viewBox?: string }) {
  return (
    <div aria-hidden className={`vb-art ${className}`}>
      <svg viewBox={viewBox} fill="none" className="h-full w-full" focusable="false">
        {children}
      </svg>
    </div>
  );
}

function Backdrop() {
  return (
    <>
      <ellipse cx="120" cy="146" rx="96" ry="9" className="fill-primary/15" />
      <circle cx="120" cy="78" r="64" className="fill-primary/10" />
      <circle cx="38" cy="40" r="6" className="fill-primary/30" />
      <circle cx="206" cy="52" r="4" className="fill-primary/40" />
      <path d="M200 100c10-6 18-2 20 6-8 4-17 2-20-6z" className="fill-primary/30" />
      <path d="M26 96c-8-6-16-2-18 6 8 4 16 2 18-6z" className="fill-primary/25" />
    </>
  );
}

/** وش كلب بيتقعد: بيتكرر في البطاقات والحالات الفاضية */
function Dog({ x = 0, y = 0, s = 1 }: { x?: number; y?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-34-8c-14-4-22 8-18 26 10 2 20-6 22-20z" className="fill-amber-500" />
      <path d="M34-8c14-4 22 8 18 26-10 2-20-6-22-20z" className="fill-amber-500" />
      <circle cx="0" cy="6" r="36" className={FUR} />
      <ellipse cx="0" cy="22" rx="19" ry="14" className="fill-amber-50" />
      <circle cx="-14" cy="2" r="5" className="fill-white" />
      <circle cx="14" cy="2" r="5" className="fill-white" />
      <circle cx="-13" cy="3" r="2.6" className={INK} />
      <circle cx="15" cy="3" r="2.6" className={INK} />
      <ellipse cx="0" cy="15" rx="6" ry="4.2" className={INK} />
      <path d="M-8 26c4 5 12 5 16 0" className="stroke-emerald-950" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M0 19v6" className="stroke-emerald-950" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="-24" cy="16" rx="5" ry="3.5" className="fill-rose-300/60" />
      <ellipse cx="24" cy="16" rx="5" ry="3.5" className="fill-rose-300/60" />
    </g>
  );
}

function Cat({ x = 0, y = 0, s = 1 }: { x?: number; y?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-34-12l2-30 24 18z" className="fill-slate-300" />
      <path d="M34-12l-2-30-24 18z" className="fill-slate-300" />
      <path d="M-30-18l1-14 11 8z" className="fill-rose-300/80" />
      <path d="M30-18l-1-14-11 8z" className="fill-rose-300/80" />
      <ellipse cx="0" cy="6" rx="38" ry="33" className="fill-slate-200" />
      <path d="M-10-24v10M0-26v12M10-24v10" className="stroke-slate-400" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="-14" cy="4" rx="5.5" ry="6.5" className="fill-lime-200" />
      <ellipse cx="14" cy="4" rx="5.5" ry="6.5" className="fill-lime-200" />
      <ellipse cx="-14" cy="5" rx="2" ry="5" className={INK} />
      <ellipse cx="14" cy="5" rx="2" ry="5" className={INK} />
      <path d="M-3 17h6l-3 4z" className="fill-rose-400" />
      <path d="M-8 24c3 3 5 3 8 0 3 3 5 3 8 0" className="stroke-emerald-950" strokeWidth="2" strokeLinecap="round" />
      <path d="M-44 14l-20-4M-44 21l-20 3M44 14l20-4M44 21l20 3" className="stroke-slate-400" strokeWidth="1.8" strokeLinecap="round" />
    </g>
  );
}

function Paw({ x, y, s = 1, className = "fill-primary/40" }: { x: number; y: number; s?: number; className?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} className={className}>
      <ellipse cx="0" cy="6" rx="8" ry="6.5" />
      <ellipse cx="-9" cy="-4" rx="3.2" ry="4" />
      <ellipse cx="-3" cy="-9" rx="3.2" ry="4.2" />
      <ellipse cx="4" cy="-9" rx="3.2" ry="4.2" />
      <ellipse cx="10" cy="-4" rx="3.2" ry="4" />
    </g>
  );
}

function Heart({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 8C-14-2-10-14 0-8 10-14 14-2 0 8z" className="fill-rose-400" />;
}

/** كلب وقطة مع قلب ونبتة: للأقسام اللي بتتكلم عن الحيوانات */
export function PetsScene({ className = "" }: ArtProps) {
  return (
    <Wrap className={className}>
      <Backdrop />
      <Dog x={82} y={86} s={1} />
      <path d="M52 118c4 18 60 18 64 0z" className={FUR_DARK} />
      <Cat x={160} y={92} s={0.92} />
      <path d="M128 124c4 16 62 16 66 0z" className="fill-slate-300" />
      <Heart x={120} y={36} s={1.4} />
      <Paw x={198} y={30} s={0.8} />
      <Paw x={40} y={128} s={0.7} className="fill-primary/30" />
    </Wrap>
  );
}

/** بطبيب بالبالطو وسماعة، مجرّد من غير ملامح حقيقية */
export function VetScene({ className = "" }: ArtProps) {
  return (
    <Wrap className={className}>
      <Backdrop />
      {/* body */}
      <path d="M70 146c0-34 14-50 40-50h20c26 0 40 16 40 50z" className="fill-card stroke-primary" strokeWidth="3" />
      <path d="M120 96l-14 22 14 28 14-28z" className="fill-primary/20" />
      <path d="M104 98c-6 16-6 34 4 44M136 98c6 16 6 34-4 44" className="stroke-primary" strokeWidth="3" strokeLinecap="round" />
      <circle cx="108" cy="146" r="6" className="fill-primary" />
      {/* stethoscope */}
      <path d="M96 98c-4 22 8 30 24 30" className="stroke-emerald-700" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <circle cx="122" cy="128" r="6.5" className="fill-primary stroke-card" strokeWidth="2.5" />
      {/* head */}
      <circle cx="120" cy="64" r="26" className="fill-amber-200" />
      <path d="M94 62c2-22 16-30 28-30 14 0 24 10 24 28-8-8-16-12-26-12-10 0-20 4-26 14z" className="fill-emerald-900" />
      <circle cx="111" cy="68" r="2.6" className={INK} />
      <circle cx="129" cy="68" r="2.6" className={INK} />
      <path d="M113 78c4 4 10 4 14 0" className="stroke-emerald-950" strokeWidth="2.4" strokeLinecap="round" />
      {/* badge */}
      <rect x="146" y="116" width="22" height="22" rx="6" className="fill-primary" />
      <path d="M157 121v12M151 127h12" className="stroke-white" strokeWidth="3" strokeLinecap="round" />
      {/* little dog patient */}
      <Dog x={196} y={118} s={0.55} />
      <Heart x={40} y={50} s={1} />
    </Wrap>
  );
}

/** مبنى عيادة بعلامة صليب وباب وشجر: رسم عام، مش صورة لعيادة حقيقية */
export function ClinicScene({ className = "" }: ArtProps) {
  return (
    <Wrap className={className}>
      <Backdrop />
      <rect x="62" y="56" width="116" height="90" rx="10" className="fill-card stroke-primary" strokeWidth="3" />
      <path d="M52 62l68-30 68 30" className="stroke-primary" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="104" y="44" width="32" height="32" rx="9" className="fill-primary" />
      <path d="M120 51v18M111 60h18" className="stroke-white" strokeWidth="4" strokeLinecap="round" />
      <rect x="74" y="88" width="24" height="22" rx="5" className="fill-primary/20" />
      <rect x="142" y="88" width="24" height="22" rx="5" className="fill-primary/20" />
      <path d="M110 146V112a10 10 0 0 1 20 0v34z" className="fill-primary/80" />
      <Paw x={120} y={126} s={0.5} className="fill-white/90" />
      {/* trees */}
      <circle cx="38" cy="112" r="16" className="fill-primary/60" />
      <rect x="36" y="124" width="4" height="22" rx="2" className="fill-emerald-800" />
      <circle cx="206" cy="108" r="18" className="fill-primary/50" />
      <rect x="204" y="122" width="4" height="24" rx="2" className="fill-emerald-800" />
      <Paw x={196} y={150} s={0.6} className="fill-primary/40" />
    </Wrap>
  );
}

/** كتاب مفتوح مع ورقة وقلب وشريط: للمعرفة والمقالات */
export function KnowledgeScene({ className = "" }: ArtProps) {
  return (
    <Wrap className={className}>
      <Backdrop />
      <path d="M120 54c-18-10-46-10-64-2v78c18-8 46-8 64 2z" className="fill-card stroke-primary" strokeWidth="3" strokeLinejoin="round" />
      <path d="M120 54c18-10 46-10 64-2v78c-18-8-46-8-64 2z" className="fill-card stroke-primary" strokeWidth="3" strokeLinejoin="round" />
      <path d="M120 54v78" className="stroke-primary" strokeWidth="3" />
      <path d="M72 70c10-3 28-3 38 1M72 84c10-3 28-3 38 1M72 98c10-3 20-3 28 0" className="stroke-primary/40" strokeWidth="4" strokeLinecap="round" />
      <path d="M170 70c-10-3-28-3-38 1M170 84c-10-3-28-3-38 1" className="stroke-primary/40" strokeWidth="4" strokeLinecap="round" />
      <Paw x={156} y={104} s={0.9} />
      <path d="M150 34h22v28l-11-7-11 7z" className="fill-rose-400" transform="translate(6 -4) rotate(8 161 48)" />
      <path d="M44 56c10-14 24-14 30-6-10 2-22 6-30 6z" className="fill-primary/60" />
      <path d="M196 40c8-8 18-6 22 0-8 4-16 4-22 0z" className="fill-primary/50" />
      <circle cx="40" cy="36" r="5" className="fill-amber-300" />
      <path d="M200 76l4 8 8 4-8 4-4 8-4-8-8-4 8-4z" className="fill-amber-300" />
    </Wrap>
  );
}

/** موبايل بدرع وعلامة صح: للدخول والتسجيل */
export function AuthScene({ className = "" }: ArtProps) {
  return (
    <Wrap className={className}>
      <Backdrop />
      <rect x="86" y="26" width="68" height="116" rx="14" className="fill-card stroke-primary" strokeWidth="3" />
      <rect x="108" y="32" width="24" height="5" rx="2.5" className="fill-primary/30" />
      <path d="M120 54l24 8v16c0 16-10 26-24 32-14-6-24-16-24-32V62z" className="fill-primary" />
      <path d="M108 80l9 9 16-18" className="stroke-white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="98" y="116" width="44" height="7" rx="3.5" className="fill-primary/25" />
      <rect x="98" y="127" width="30" height="7" rx="3.5" className="fill-primary/15" />
      <Dog x={46} y={110} s={0.62} />
      <Cat x={196} y={112} s={0.6} />
      <Heart x={186} y={48} s={0.9} />
      <Paw x={52} y={50} s={0.7} />
    </Wrap>
  );
}

/** شبكة نقط وحيوانات حوالين قلب: للصفحة التعريفية */
export function AboutScene({ className = "" }: ArtProps) {
  return (
    <Wrap className={className}>
      <Backdrop />
      <path d="M70 100L120 70l50 30M120 70v-30" className="stroke-primary/40" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
      <circle cx="120" cy="82" r="30" className="fill-primary" />
      <path d="M120 98C100 84 104 68 120 76c16-8 20 8 0 22z" className="fill-white" />
      <circle cx="70" cy="104" r="22" className="fill-card stroke-primary" strokeWidth="3" />
      <Dog x={70} y={102} s={0.38} />
      <circle cx="170" cy="104" r="22" className="fill-card stroke-primary" strokeWidth="3" />
      <Cat x={170} y={104} s={0.36} />
      <circle cx="120" cy="34" r="19" className="fill-card stroke-primary" strokeWidth="3" />
      <path d="M120 24v20M110 34h20" className="stroke-primary" strokeWidth="4" strokeLinecap="round" />
      <Paw x={120} y={138} s={0.7} />
    </Wrap>
  );
}

/** صورة رمزية دافية لحيوان من غير صورة: كلب أو قطة (أي نوع تاني بيطلع كلب) */
export function PetAvatar({ species, className = "" }: { species?: string | null; className?: string }) {
  const cat = species === "cat";
  return (
    <div aria-hidden className={`vb-art grid place-items-center bg-gradient-to-br from-amber-100 to-primary/20 dark:from-amber-200/20 dark:to-primary/25 ${className}`}>
      <svg viewBox="-60 -50 120 110" className="h-[72%] w-[72%]" fill="none" focusable="false">
        {cat ? <Cat x={0} y={8} s={0.95} /> : <Dog x={0} y={8} s={1.05} />}
      </svg>
    </div>
  );
}

/** غلاف مقال بدون صورة: رسمة معرفة على خلفية خضراء ناعمة */
export function ArticleCover({ className = "" }: ArtProps) {
  return (
    <div aria-hidden className={`vb-art flex items-center justify-center bg-gradient-to-br from-primary/15 via-primary/5 to-amber-100/60 dark:to-amber-200/10 ${className}`}>
      <KnowledgeScene className="h-full w-full max-w-xs" />
    </div>
  );
}
