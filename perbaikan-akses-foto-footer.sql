-- Jalankan sekali di Supabase SQL Editor.
-- Mengizinkan halaman publik membaca hanya baris pengaturan website Mahistik.
GRANT SELECT ON TABLE public.site_settings TO anon, authenticated;
DROP POLICY IF EXISTS "Public read Mahistik site content" ON public.site_settings;
CREATE POLICY "Public read Mahistik site content"
ON public.site_settings
FOR SELECT
TO anon, authenticated
USING (setting_key = 'public_site_content');
