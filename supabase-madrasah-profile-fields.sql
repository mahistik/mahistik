-- Jalankan sekali di Supabase SQL Editor sebelum memakai formulir profil madrasah baru.
-- Kolom JSONB menyimpan rincian profil tambahan tanpa mengubah kolom madrasah yang sudah ada.
ALTER TABLE public.madrasahs
ADD COLUMN IF NOT EXISTS profile_details jsonb NOT NULL DEFAULT '{}'::jsonb;

COMMENT ON COLUMN public.madrasahs.profile_details IS
'Rincian profil madrasah terstruktur yang diisi melalui dashboard Mahistik.';
