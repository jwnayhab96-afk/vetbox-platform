import React from "react";

/**
 * مجموعة رسومات فيت بوكس: رسومات 3D ناعمة (مولّدة بالذكاء الاصطناعي ومضغوطة WebP، حوالي 20-60 KB للواحدة).
 * كلها رسوم توضيحية واضحة إنها رسم: مفيش صور حقيقية لعيادات أو دكاترة، والمبنى والشخصيات خيالية.
 * خلفيتها أخضر غامق بتتماشى مع الفاتح والداكن، والمكوّن بيحطها في إطار بحواف مدورة وظل.
 */

type ArtProps = { className?: string };

function Tile({ src, className = "", eager = false }: { src: string; className?: string; eager?: boolean }) {
  return (
    <div aria-hidden className={`vb-art relative overflow-hidden rounded-2xl bg-emerald-900 shadow-xl shadow-emerald-950/25 ring-1 ring-white/25 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" width={720} height={540} loading={eager ? "eager" : "lazy"} decoding="async" className="h-full w-full object-cover" />
      <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/10" />
    </div>
  );
}

export const PetsScene = ({ className }: ArtProps) => <Tile src="/illustrations/pets.webp" className={className} />;
export const VetScene = ({ className }: ArtProps) => <Tile src="/illustrations/vet.webp" className={className} />;
export const ClinicScene = ({ className }: ArtProps) => <Tile src="/illustrations/clinic.webp" className={className} />;
export const KnowledgeScene = ({ className }: ArtProps) => <Tile src="/illustrations/knowledge.webp" className={className} />;
export const AuthScene = ({ className }: ArtProps) => <Tile src="/illustrations/auth.webp" className={className} />;
export const AboutScene = ({ className }: ArtProps) => <Tile src="/illustrations/about.webp" className={className} />;

/** صورة رمزية دافية لحيوان من غير صورة: قطة للقطط، وكلب لأي نوع تاني */
export function PetAvatar({ species, className = "" }: { species?: string | null; className?: string }) {
  const src = species === "cat" ? "/illustrations/cat.webp" : "/illustrations/dog.webp";
  return (
    <div aria-hidden className={`vb-art overflow-hidden bg-emerald-900 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" width={384} height={384} loading="lazy" decoding="async" className="h-full w-full object-cover" />
    </div>
  );
}

/** غلاف مقال أو عيادة بدون صورة */
export function ArticleCover({ className = "" }: ArtProps) {
  return <Tile src="/illustrations/knowledge.webp" className={`!rounded-none !shadow-none !ring-0 ${className}`} />;
}
