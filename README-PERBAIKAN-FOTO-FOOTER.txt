PERBAIKAN FOTO BERANDA DAN FOOTER MAHISTIK

1. Jalankan file perbaikan-akses-foto-footer.sql di Supabase SQL Editor.
   Ini memberi hak baca untuk halaman publik pada satu baris pengaturan website saja.
2. Ganti file app.js dan styles.css di repositori GitHub dengan versi dari ZIP ini.
3. Jangan hapus atau mengganti data Supabase, bucket mahistik-media, atau foto yang sudah diunggah.
4. Setelah GitHub Pages selesai memperbarui, buka website dengan Ctrl+F5.

Perubahan:
- Pembacaan pengaturan foto dipisahkan dari pembacaan tabel konten lain, sehingga kegagalan satu tabel tidak menghilangkan foto profil/beranda.
- Footer dibuat tetap di bawah layar saat halaman digulir, untuk halaman utama dan halaman program.
- Jika URL foto tidak dapat dimuat, browser console memberi petunjuk; foto tidak dihapus dari Storage.
