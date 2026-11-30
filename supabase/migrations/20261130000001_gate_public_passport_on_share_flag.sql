-- قفل تسريب بيانات الحيوان من صفحة الـQR العامة.
-- قبل الميجريشن ده، pet_public_passport و verify_pet_passport كانوا بيرجعوا
-- بيانات التعريف (الاسم، الصورة، رقم الشريحة، العلامات المميزة) لأي حد معاه
-- الـUUID بتاع الحيوان، حتى لو المربي قافل المشاركة العامة.
-- بعده: الاتنين بيرجعوا NULL طالما public_share_enabled = false.

CREATE OR REPLACE FUNCTION public.pet_public_passport(target_pet_id UUID)
RETURNS JSONB AS $$
    SELECT CASE
        WHEN p.public_share_enabled THEN jsonb_build_object(
            'id', p.id, 'name', p.name, 'species', p.species, 'breed', p.breed,
            'gender', p.gender, 'birth_date', p.birth_date, 'is_age_estimated', p.is_age_estimated,
            'estimated_age_months', p.estimated_age_months, 'photo_url', p.photo_url,
            'microchip_number', p.microchip_number, 'identifying_marks', p.identifying_marks,
            'created_at', p.created_at,
            'share_enabled', p.public_share_enabled,
            'emergency_phone', COALESCE(NULLIF(btrim(p.public_emergency_phone), ''), owner.phone),
            'vaccinations_count', (
                SELECT count(*) FROM public.vaccination_records v WHERE v.pet_id = p.id
            ),
            'next_due_date', (
                SELECT min(v.next_due_date) FROM public.vaccination_records v
                WHERE v.pet_id = p.id AND v.next_due_date IS NOT NULL AND v.next_due_date >= CURRENT_DATE
            ),
            'vaccinations', COALESCE((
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
        )
        ELSE NULL
    END
    FROM public.pets p
    JOIN public.profiles owner ON owner.id = p.owner_id
    WHERE p.id = target_pet_id AND p.is_deceased = false
    LIMIT 1;
$$ LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '';

REVOKE ALL ON FUNCTION public.pet_public_passport(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.pet_public_passport(UUID) TO anon, authenticated;

-- الدالة القديمة (fallback) تتقفل بنفس الشرط عشان متفضلش طريق جانبي لنفس البيانات.
CREATE OR REPLACE FUNCTION public.verify_pet_passport(target_pet_id UUID)
RETURNS JSONB AS $$
    SELECT CASE
        WHEN p.public_share_enabled THEN jsonb_build_object(
            'id', p.id, 'name', p.name, 'species', p.species, 'breed', p.breed,
            'gender', p.gender, 'birth_date', p.birth_date, 'is_age_estimated', p.is_age_estimated,
            'estimated_age_months', p.estimated_age_months, 'photo_url', p.photo_url,
            'microchip_number', p.microchip_number, 'identifying_marks', p.identifying_marks,
            'created_at', p.created_at
        )
        ELSE NULL
    END
    FROM public.pets p
    WHERE p.id = target_pet_id AND p.is_deceased = false
    LIMIT 1;
$$ LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '';

REVOKE ALL ON FUNCTION public.verify_pet_passport(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.verify_pet_passport(UUID) TO anon, authenticated;
