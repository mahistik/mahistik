PEMBARUAN PROFIL MADRASAH OTOMATIS

Isi paket:
- app.js: direktori madrasah kini menampilkan kartu ringkas dengan tautan ke profil masing-masing.
- madrasah.html, madrasah.js, madrasah.css: halaman profil dinamis berdasarkan ID madrasah.
- admin.js: kompresi foto WebP dipastikan berusaha mencapai ukuran maksimal 500 KB.

Pemasangan:
1. Cadangkan file website yang sekarang.
2. Ganti app.js dan admin.js dengan file dari paket ini.
3. Tambahkan madrasah.html, madrasah.js, dan madrasah.css ke folder utama repositori GitHub.
4. Jangan mengganti supabase-config.js.
5. Tidak perlu menjalankan SQL tambahan. Kolom profile_details sudah ditambahkan sebelumnya.

Cara mengisi galeri:
1. Buka Admin Mahistik > Galeri.
2. Tambahkan foto, pilih madrasah pada kolom Madrasah, dan centang Tampilkan di website.
3. Ulangi untuk setiap foto. Semua foto yang terhubung ke madrasah yang sama akan tampil di halaman profilnya.
4. Foto yang diunggah melalui admin dikompres ke WebP dan ditargetkan maksimal 500 KB.

Publikasi:
- Halaman profil dan kartu direktori hanya tampil jika Tampilkan di website pada data madrasah dicentang.
- Foto galeri hanya tampil jika Tampilkan di website pada foto galeri dicentang.
- Jika centang publikasi madrasah dihilangkan, halaman profil tidak dapat dibuka sebagai halaman publik.
