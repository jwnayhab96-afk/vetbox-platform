"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { SPECIES_LABELS, formatArabicDate } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  PawPrint,
  ShieldCheck,
  AlertCircle,
  PhoneCall,
  Syringe,
  CalendarClock,
  Info,
} from "lucide-react";

type PublicVaccination = {
  vaccine_name: string;
  administration_date: string;
  next_due_date?: string | null;
  is_verified_by_vet?: boolean;
};

type PublicPassport = {
  id: string;
  name: string;
  species: string;
  breed?: string | null;
  gender?: string | null;
  birth_date?: string | null;
  is_age_estimated?: boolean;
  estimated_age_months?: number | null;
  created_at: string;
  photo_url?: string | null;
  microchip_number?: string | null;
  identifying_marks?: string | null;
  share_enabled?: boolean;
  emergency_phone?: string | null;
  vaccinations_count?: number | null;
  next_due_date?: string | null;
  vaccinations?: PublicVaccination[] | null;
};

export default function PetPassportVerificationClient({ petId }: { petId: string }) {
  const [pet, setPet] = useState<PublicPassport | null>(null);
  const [checked, setChecked] = useState(false);
  // هل الداتابيز فيها دالة المشاركة الجديدة؟ لو لأ بنرجع للدالة القديمة.
  const [shareSupported, setShareSupported] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      const supabase = createClient();
      const { data, error } = await supabase.rpc("pet_public_passport", { target_pet_id: petId });
      if (!active) return;
      if (!error) {
        setPet((data as PublicPassport) || null);
        setChecked(true);
        return;
      }

      // الدالة الجديدة لسه مش متعملة على الداتابيز (ميجريشن المشاركة ما اتنفذش)،
      // فبنرجع للدالة القديمة اللي بترجع بيانات التعريف بس.
      setShareSupported(false);
      const { data: fallbackData, error: fallbackError } = await supabase.rpc("verify_pet_passport", {
        target_pet_id: petId,
      });
      if (!active) return;
      if (fallbackError) console.error("Pet passport verification failed", fallbackError);
      setPet((fallbackData as PublicPassport) || null);
      setChecked(true);
    };

    load().catch((error) => {
      console.error("Pet passport verification failed", error);
      if (active) setChecked(true);
    });
    return () => {
      active = false;
    };
  }, [petId]);

  if (!checked) return <main className="min-h-screen grid place-items-center">جارٍ التحقق من جواز الحيوان…</main>;
  if (!pet) return (
    <main className="min-h-screen grid place-items-center bg-muted/40 p-4">
      <Card className="max-w-md p-8 text-center space-y-3">
        <AlertCircle className="mx-auto h-10 w-10 text-destructive" />
        <h1 className="text-xl font-bold">تعذر التحقق من جواز الحيوان</h1>
        <Link href="/" className="text-primary underline">العودة للرئيسية</Link>
      </Card>
    </main>
  );

  const vaccinations = pet.vaccinations || [];
  const shareEnabled = Boolean(pet.share_enabled);
  const emergencyPhone = (pet.emergency_phone || "").trim();

  return (
    <main className="min-h-screen bg-muted/40 p-4 md:p-10" dir="rtl">
      <Card className="mx-auto max-w-xl overflow-hidden">
        <div className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-emerald-900 px-6 pb-16 pt-6 text-primary-foreground">
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.25)_1px,transparent_0)] [background-size:18px_18px]" />
          <div aria-hidden className="pointer-events-none absolute -end-16 -top-16 h-52 w-52 rounded-full bg-white/15 blur-2xl" />
          <div className="relative flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 ring-1 ring-white/30"><ShieldCheck className="h-6 w-6" /></span>
              <div><h1 className="text-lg font-extrabold leading-tight">جواز صحي رقمي</h1><p className="text-xs opacity-80">VET BOX • بطاقة هوية الحيوان</p></div>
            </div>
            <Badge className="gap-1 border-white/30 bg-white/20 text-white"><ShieldCheck className="h-3.5 w-3.5" /> تم التحقق</Badge>
          </div>
        </div>
        <div className="relative -mt-10 space-y-5 rounded-t-[2rem] bg-card p-6 pt-0">
          <div className="flex items-end gap-4">
            <div className="-mt-6 shrink-0 rounded-3xl bg-card p-1.5 shadow-xl ring-1 ring-border">
              {pet.photo_url ? <img src={pet.photo_url} alt="" className="h-24 w-24 rounded-2xl object-cover" /> : <div className="grid h-24 w-24 place-items-center rounded-2xl bg-primary/10 text-primary"><PawPrint className="h-10 w-10" /></div>}
            </div>
            <div className="min-w-0 pb-1">
              <h2 className="truncate font-display text-3xl font-black leading-tight">{pet.name}</h2>
              <p className="text-sm text-muted-foreground">{SPECIES_LABELS[pet.species]?.ar || pet.species}{pet.breed ? ` • ${pet.breed}` : ""}</p>
              <p dir="ltr" className="mt-1 inline-block rounded-md bg-muted px-2 py-0.5 text-right font-mono text-[11px] tracking-widest text-muted-foreground">ID {pet.id.slice(0, 8).toUpperCase()}</p>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-muted/50 p-3"><dt className="text-muted-foreground">الجنس</dt><dd className="font-semibold">{pet.gender === "male" ? "ذكر" : pet.gender === "female" ? "أنثى" : "غير محدد"}</dd></div>
            <div className="rounded-xl bg-muted/50 p-3"><dt className="text-muted-foreground">تاريخ التسجيل</dt><dd className="font-semibold">{formatArabicDate(pet.created_at)}</dd></div>
            {pet.microchip_number && <div className="rounded-xl bg-muted/50 p-3 col-span-2"><dt className="text-muted-foreground">رقم الشريحة</dt><dd className="font-mono font-semibold">{pet.microchip_number}</dd></div>}
            {pet.identifying_marks && <div className="rounded-xl bg-muted/50 p-3 col-span-2"><dt className="text-muted-foreground">علامات مميزة</dt><dd className="font-semibold">{pet.identifying_marks}</dd></div>}
          </dl>

          {/* ملخص التطعيمات */}
          <section className="rounded-2xl border border-border p-4 space-y-3">
            <h3 className="font-bold text-sm flex items-center gap-2">
              <Syringe className="h-4 w-4 text-primary" />
              ملخص التطعيمات
            </h3>
            {!shareSupported || !shareEnabled ? (
              <p className="text-xs text-muted-foreground leading-relaxed flex items-start gap-2">
                <Info className="h-4 w-4 shrink-0 mt-0.5" />
                ملخص التطعيمات ورقم الطوارئ بيظهروا هنا لما المربي يفعّل مشاركتهم من حسابه.
              </p>
            ) : vaccinations.length === 0 ? (
              <p className="text-xs text-muted-foreground">مفيش تطعيمات مسجّلة لحد دلوقتي.</p>
            ) : (
              <div className="space-y-2">
                <ul className="space-y-2">
                  {vaccinations.map((vax, idx) => (
                    <li key={`${vax.vaccine_name}-${idx}`} className="flex items-start justify-between gap-3 rounded-xl bg-muted/50 p-3 text-xs">
                      <div>
                        <span className="font-bold text-foreground block">{vax.vaccine_name}</span>
                        <span className="text-muted-foreground">
                          {formatArabicDate(vax.administration_date)}
                          {vax.is_verified_by_vet ? " • مسجّل بواسطة طبيب" : ""}
                        </span>
                      </div>
                      {vax.next_due_date && (
                        <span className="text-muted-foreground flex items-center gap-1 shrink-0">
                          <CalendarClock className="h-3.5 w-3.5" />
                          الجرعة الجاية {formatArabicDate(vax.next_due_date)}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
                {pet.next_due_date && (
                  <p className="text-xs font-bold text-primary">
                    أقرب موعد تطعيم قادم: {formatArabicDate(pet.next_due_date)}
                  </p>
                )}
              </div>
            )}
          </section>

          {/* رقم الطوارئ */}
          {shareSupported && shareEnabled && emergencyPhone && (
            <section className="rounded-2xl border border-rose-200 bg-rose-50 dark:border-rose-900 dark:bg-rose-950/40 p-4 space-y-3">
              <h3 className="font-bold text-sm text-rose-900 dark:text-rose-200 flex items-center gap-2">
                <PhoneCall className="h-4 w-4" />
                في حالة الطوارئ
              </h3>
              <p className="text-xs text-rose-800 dark:text-rose-300 leading-relaxed">
                رقم صاحب الحيوان. كلّم الرقم ده الأول قبل أي إجراء، ولو مش بيرد اتجه لأقرب عيادة بيطرية.
              </p>
              <a
                href={`tel:${emergencyPhone}`}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-3 text-sm font-bold text-white hover:bg-rose-700"
              >
                <PhoneCall className="h-4 w-4" />
                اتصل بالمربي
              </a>
            </section>
          )}

          <p className="text-xs text-muted-foreground">
            الصفحة دي بتعرض بيانات التعريف، وبتعرض ملخص التطعيمات ورقم الطوارئ بس لو صاحب الحيوان فعّل مشاركتهم. السجل الطبي الكامل مش معروض هنا.
          </p>
        </div>
      </Card>
    </main>
  );
}
