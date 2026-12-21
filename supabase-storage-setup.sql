-- Jalankan satu kali di Supabase > SQL Editor.
-- Membuat bucket foto publik; unggah dan hapus hanya untuk admin aktif.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('mahistik-media', 'mahistik-media', true, 512000, ARRAY['image/webp'])
ON CONFLICT (id) DO UPDATE SET
  public = true,
  file_size_limit = 512000,
  allowed_mime_types = ARRAY['image/webp'];

DROP POLICY IF EXISTS "Mahistik public read images" ON storage.objects;
CREATE POLICY "Mahistik public read images"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'mahistik-media');

DROP POLICY IF EXISTS "Mahistik admins upload images" ON storage.objects;
CREATE POLICY "Mahistik admins upload images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'mahistik-media' AND public.is_admin());

DROP POLICY IF EXISTS "Mahistik admins update images" ON storage.objects;
CREATE POLICY "Mahistik admins update images"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'mahistik-media' AND public.is_admin())
WITH CHECK (bucket_id = 'mahistik-media' AND public.is_admin());

DROP POLICY IF EXISTS "Mahistik admins delete images" ON storage.objects;
CREATE POLICY "Mahistik admins delete images"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'mahistik-media' AND public.is_admin());

-- Izinkan pengunjung membaca hanya pengaturan profil/tampilan publik.
DROP POLICY IF EXISTS "Public read Mahistik site content" ON public.site_settings;
CREATE POLICY "Public read Mahistik site content"
ON public.site_settings FOR SELECT
TO anon, authenticated
USING (setting_key = 'public_site_content');
