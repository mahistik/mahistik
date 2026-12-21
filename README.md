# Mahistik — Prototype GitHub Pages

Prototype website statis Mahistik dengan gaya hijau tua, krem, dan emas.

## Isi
- `index.html` — website publik satu halaman dengan bagian profil, madrasah, agenda, laporan, publikasi, dan galeri.
- `styles.css` — desain responsif desktop dan ponsel.
- `app.js` — render konten dan pencarian/filter laporan.
- `data.json` — sumber data website.
- `admin.html` — alat bantu lokal untuk menambah agenda/laporan dan mengunduh `data.json` baru.

## Publikasi gratis di GitHub Pages
1. Buat akun GitHub jika belum punya.
2. Buat repository baru, misalnya `mahistik`.
3. Unggah seluruh file dan folder paket ini ke root repository.
4. Buka **Settings → Pages**.
5. Pada **Build and deployment**, pilih **Deploy from a branch**.
6. Pilih branch `main`, folder `/ (root)`, lalu **Save**.
7. Tunggu proses publikasi. URL umumnya `https://USERNAME.github.io/mahistik/`.

## Cara memperbarui konten
1. Unduh/salin `data.json` dari repository.
2. Buka `admin.html` di browser komputer.
3. Pilih berkas `data.json`.
4. Tambahkan agenda atau laporan.
5. Klik **Unduh data.json terbaru**.
6. Ganti `data.json` di repository dengan berkas hasil unduhan. GitHub Pages akan menerbitkan perubahan setelah beberapa saat.

## Batasan penting
- `admin.html` adalah alat bantu lokal, BUKAN dashboard admin online, bukan sistem login, dan tidak mengunggah otomatis ke GitHub.
- Semua isi `data.json` yang diterbitkan bersifat publik. Jangan masukkan data pribadi/sensitif atau dokumen internal.
- Tautan Google Drive harus memiliki izin akses yang sesuai sebelum ditampilkan ke publik.
- Data madrasah yang sudah disediakan hanya penanda awal dari tiga halaman lama yang ditemukan; isi ringkasnya perlu diverifikasi dan dilengkapi.
- Agenda, laporan, artikel, foto, kontak, dan profil personal belum diisi karena belum ada materi terverifikasi.
- Paket ini tidak memerlukan library eksternal atau layanan berbayar.

## Lisensi
Silakan sesuaikan dan gunakan untuk proyek Mahistik.
