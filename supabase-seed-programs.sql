-- Jalankan satu kali di Supabase SQL Editor untuk mengisi 12 kategori program Mahistik.
-- Query ini tidak menambahkan nama yang sudah ada.
INSERT INTO public.programs (name, sort_order, is_active)
SELECT v.name, v.sort_order, true
FROM (VALUES
 ('Pengembangan Profesi', 1),
 ('Program Hubungan Masyarakat', 2),
 ('Program Sarana dan Prasarana', 3),
 ('Program Kesiswaan', 4),
 ('Program Kurikulum', 5),
 ('Pendampingan Penilaian', 6),
 ('Pendampingan Persiapan', 7),
 ('Sambangan / Anjangsana', 8),
 ('Pengabdian Masyarakat', 9),
 ('Penilaian Kinerja', 10),
 ('Berbagi File', 11),
 ('Rakor', 12)
) AS v(name, sort_order)
WHERE NOT EXISTS (
  SELECT 1 FROM public.programs p WHERE lower(p.name) = lower(v.name)
);
