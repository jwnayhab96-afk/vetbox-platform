"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Card } from "@/components/ui/card";
import { ShieldAlert } from "lucide-react";

type GateState = "loading" | "allowed" | "denied";

/**
 * بوابة صفحات الإدارة: بتتأكد إن الزائر مسجّل دخوله ودوره admin
 * قبل ما تعرض أي حاجة من واجهة الإدارة. حماية البيانات نفسها على
 * السيرفر (RLS)؛ دي طبقة إخفاء للواجهة عن غير الأدمن.
 */
export function AdminGate({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<GateState>("loading");

  useEffect(() => {
    let active = true;
    const check = async () => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!active) return;
      if (!user) {
        setState("denied");
        return;
      }
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();
      if (!active) return;
      setState(profile?.role === "admin" ? "allowed" : "denied");
    };
    check().catch(() => {
      if (active) setState("denied");
    });
    return () => {
      active = false;
    };
  }, []);

  if (state === "loading") {
    return (
      <main className="min-h-screen grid place-items-center bg-background p-4">
        <p className="text-sm text-muted-foreground">جارٍ التحقق من الصلاحيات…</p>
      </main>
    );
  }

  if (state === "denied") {
    return (
      <main className="min-h-screen grid place-items-center bg-muted/40 p-4">
        <Card className="max-w-md p-8 text-center space-y-3">
          <ShieldAlert className="mx-auto h-10 w-10 text-destructive" />
          <h1 className="text-xl font-bold">هذه الصفحة مخصصة لإدارة المنصة فقط</h1>
          <p className="text-sm text-muted-foreground">
            لو عندك حساب إدارة، سجّل دخولك من هنا.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm">
            <Link href="/auth/login" className="text-primary underline">
              تسجيل الدخول
            </Link>
            <Link href="/" className="text-primary underline">
              العودة للرئيسية
            </Link>
          </div>
        </Card>
      </main>
    );
  }

  return <>{children}</>;
}
