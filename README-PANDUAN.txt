MAHISTIK — VERSI DASHBOARD SUPABASE
=================================

Isi paket:
- index.html, app.js, styles.css, data.json: website publik dengan desain awal dipertahankan.
- admin.html, admin.js: dashboard admin online dengan login Supabase.
- supabase-config.js: URL project dan publishable key.
- supabase-seed-programs.sql: pengisian awal 12 kategori program.

CARA MEMASANG
1. Cadangkan/unduh dahulu seluruh isi repositori GitHub yang sekarang.
2. Ekstrak ZIP ini.
3. Unggah dan timpa file-file di dalam folder ini ke repositori GitHub Pages Mahistik.
   Pastikan file berada di folder utama repositori, sejajar dengan index.html.
4. Buka website publik untuk memastikan halaman utama tampil.
5. Buka https://mahistik.github.io/mahistik/admin.html untuk dashboard admin.
6. Masuk menggunakan email dan kata sandi akun Supabase yang sudah dibuat.
7. Jika tab Program masih kosong, buka Supabase > SQL Editor, jalankan isi
   supabase-seed-programs.sql satu kali, lalu tekan Muat ulang di dashboard.

PENTING
- Dashboard menggunakan Supabase Auth dan memeriksa admin_users untuk memastikan
  akun terdaftar dan aktif.
- Publishable key di supabase-config.js memang untuk penggunaan browser. Jangan
  pernah memasukkan service_role key atau secret key ke file website.
- Akses database tetap dilindungi oleh Row Level Security (RLS) di Supabase.
- Konten yang diberi status Tampilkan di website akan dapat dibaca publik sesuai
  kebijakan RLS. Masukkan hanya informasi, foto, dan dokumen yang layak dibuka.
- Data rahasia tetap dilaporkan melalui jalur internal di luar website.
- Fitur Berbagi File dan Galeri saat ini menggunakan tautan URL publik. Berkas
  tidak diunggah langsung dari dashboard; unggah ke penyimpanan publik pilihan
  Anda terlebih dahulu, lalu tempelkan tautannya.
- Struktur activities saat ini menghubungkan satu kegiatan ke satu madrasah.
  Untuk satu kegiatan lintas beberapa madrasah, diperlukan perubahan skema
  database tersendiri di tahap berikutnya.
- Halaman publik memakai data Supabase yang dipublikasikan. Jika Supabase belum
  dapat dibaca, halaman akan menampilkan data cadangan dari data.json.
- Tiga profil madrasah awal di data.json tetap menjadi cadangan lokal. Agar
  profil tampil dari Supabase, masukkan data madrasah melalui dashboard dan
  aktifkan Tampilkan di website.
