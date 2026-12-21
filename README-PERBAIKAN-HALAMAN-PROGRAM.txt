PEMBARUAN HALAMAN PROGRAM MAHISTIK

File dalam paket:
- app.js: membuat setiap kartu kategori program memiliki tautan ke halaman detail.
- program.html dan program.js: halaman detail program memakai header/footer Mahistik dan mengambil program, kegiatan, serta foto galeri dari Supabase.
- styles.css: tampilan kartu dan halaman detail program.

CARA MEMASANG:
1. Ekstrak ZIP.
2. Unggah/ganti 4 file tersebut di folder utama repositori GitHub Pages (sejajar dengan index.html).
3. Commit perubahan.
4. Buka website dan tekan Ctrl + Shift + R.

CARA MENGISI KONTEN MELALUI ADMIN:
1. Tab Program: tambah/ubah nama program dan isi kolom Deskripsi.
2. Tab Kegiatan: tambah kegiatan, pilih Kategori program, isi judul, tanggal, lokasi, dan uraian. Centang Tampilkan di website.
3. Tab Galeri: tambah foto, pilih Kegiatan terkait yang sesuai, isi judul/keterangan/tanggal, lalu centang Tampilkan di website.
4. Kegiatan dan galeri akan tampil di halaman detail kategori program yang dipilih.

Tidak perlu SQL tambahan. Fitur menggunakan kolom yang sudah dipakai oleh dashboard saat ini: programs.description, activities.program_id, activities.activity_date, dan gallery.activity_id.
