# Prompt Log — Website Kopi Senja

| Tahap | Tujuan | Ringkasan Prompt | Verifikasi & Perbaikan Manusia |
| :--- | :--- | :--- | :--- |
| 1 | Struktur (`index.html`) | Buat halaman profil 1 halaman UMKM Kopi Senja dengan HTML5 semantik, menu 6 item, testimoni, lokasi, dan form kontak. | Mengecek `alt` gambar, label input, dan ID yang dipakai JS. |
| 2 | Gaya (`style.css`) | Terapkan palet cokelat-krem mobile-first, nav sticky, grid 1 kolom (<768px) dan 3 kolom (>=768px). | Menguji tampilan di DevTools `375px` dan `1280px` agar tidak ada overflow. |
| 3 | Interaksi (`script.js`) | Tambah toggle hamburger + `aria-expanded`, filter kategori menu, dan validasi form kontak. | Menambahkan guard `null` serta menguji kasus input email kosong/tidak valid. |
| 4 | Rilis (GitHub Pages) | Publikasi folder `web-umkm` ke branch `main` dan aktifkan Pages dari `/ (root)`. | Memverifikasi URL publik, Console bebas error, dan skor Lighthouse. |