-- مشاركة اختيارية لبيانات الطوارئ وملخص التطعيمات في صفحة الـQR العامة.
-- المربي هو اللي بيفعّل المشاركة من صفحة حيوانه، والافتراضي إنها مقفولة.

ALTER TABLE public.pets
    ADD COLUMN IF NOT EXISTS public_share_enabled BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN IF NOT EXISTS public_emergency_phone TEXT;

COMMENT ON COLUMN public.pets.public_share_enabled IS 'موافقة المربي على إظهار ملخص التطعيمات ورقم الطوارئ في صفحة الـQR العامة';
COMMENT ON COLUMN public.pets.public_emergency_phone IS 'رقم الطوارئ اللي يظهر في صفحة الـQR. لو فاضي بنستخدم رقم المربي المسجّل في profiles.phone';

CREATE OR REPLACE FUNCTION public.pet_public_passport(target_pet_id UUID)
RETURNS JSONB AS $$
    SELECT jsonb_build_object(
        'id', p.id, 'name', p.name, 'species', p.species, 'breed', p.breed,
        'gender', p.gender, 'birth_date', p.birth_date, 'is_age_estimated', p.is_age_estimated,
        'estimated_age_months', p.estimated_age_months, 'photo_url', p.photo_url,
        'microchip_number', p.microchip_number, 'identifying_marks', p.identifying_marks,
        'created_at', p.created_at,
        'share_enabled', p.public_share_enabled,
        'emergency_phone', CASE
            WHEN p.public_share_enabled THEN COALESCE(NULLIF(btrim(p.public_emergency_phone), ''), owner.phone)
            ELSE NULL
        END,
        'vaccinations_count', CASE
            WHEN p.public_share_enabled THEN (
                SELECT count(*) FROM public.vaccination_records v WHERE v.pet_id = p.id
            )
            ELSE NULL
        END,
        'next_due_date', CASE
            WHEN p.public_share_enabled THEN (
                SELECT min(v.next_due_date) FROM public.vaccination_records v
                WHERE v.pet_id = p.id AND v.next_due_date IS NOT NULL AND v.next_due_date >= CURRENT_DATE
            )
            ELSE NULL
        END,
        'vaccinations', CASE
            WHEN p.public_share_enabled THEN COALESCE((
                SELECT jsonb_agg(
                    jsonb_build_object(
                        'vaccine_name', recent.vaccine_name,
                        'administration_date', recent.administration_date,
                        'next_due_date', recent.next_due_date,
                        'is_verified_by_vet', recent.is_verified_by_vet
                    ) ORDER BY recent.administration_date DESC
                )
                FROM (
                    SELECT vr.vaccine_name, vr.administration_date, vr.next_due_date, vr.is_verified_by_vet
                    FROM public.vaccination_records vr
                    WHERE vr.pet_id = p.id
                    ORDER BY vr.administration_date DESC
                    LIMIT 6
                ) recent
            ), '[]'::jsonb)
            ELSE NULL
        END
    )
    FROM public.pets p
    JOIN public.profiles owner ON owner.id = p.owner_id
    WHERE p.id = target_pet_id AND p.is_deceased = false
    LIMIT 1;
$$ LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '';

REVOKE ALL ON FUNCTION public.pet_public_passport(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.pet_public_passport(UUID) TO anon, authenticated;
