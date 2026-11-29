import React from "react";

type Kind = "reminders" | "visits" | "pets";

/** رسوم SVG خفيفة لحالات "مفيش بيانات"، بألوان الهوية وتشتغل في الوضع الداكن. */
export function EmptyIllustration({ kind, className = "" }: { kind: Kind; className?: string }) {
  return (
    <svg viewBox="0 0 160 120" role="img" aria-hidden className={`h-28 w-36 ${className}`} fill="none">
      <ellipse cx="80" cy="108" rx="52" ry="7" className="fill-primary/10" />
      <circle cx="80" cy="56" r="44" className="fill-primary/10" />
      {kind === "reminders" && (
        <>
          <rect x="46" y="30" width="68" height="62" rx="12" className="fill-card stroke-primary" strokeWidth="3" />
          <path d="M46 48h68" className="stroke-primary" strokeWidth="3" />
          <path d="M62 24v14M98 24v14" className="stroke-primary" strokeWidth="4" strokeLinecap="round" />
          <path d="M64 70l10 10 22-22" className="stroke-primary" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {kind === "visits" && (
        <>
          <rect x="50" y="26" width="60" height="70" rx="10" className="fill-card stroke-primary" strokeWidth="3" />
          <path d="M62 44h36M62 56h36M62 68h20" className="stroke-primary/50" strokeWidth="4" strokeLinecap="round" />
          <path d="M104 86l-10-8-8 8" className="stroke-primary" strokeWidth="0" />
          <path d="M96 84h16l-6-10-6 14-4-8-4 4" className="stroke-primary" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {kind === "pets" && (
        <>
          <ellipse cx="80" cy="74" rx="20" ry="17" className="fill-primary" />
          <ellipse cx="52" cy="54" rx="8" ry="11" className="fill-primary" />
          <ellipse cx="68" cy="40" rx="8" ry="11" className="fill-primary" />
          <ellipse cx="92" cy="40" rx="8" ry="11" className="fill-primary" />
          <ellipse cx="108" cy="54" rx="8" ry="11" className="fill-primary" />
        </>
      )}
    </svg>
  );
}
