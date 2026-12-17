# Daftar Menu Digital Mobile (QR Menu) — Pecel Lele 3 Putra

Website daftar menu khusus layar HP (*mobile-first*) untuk **Pecel Lele 3 Putra** (Jl. Dakwah No.8, Labuhan Ratu, Kec. Kedaton, Kota Bandar Lampung).

## Fitur Utama untuk Pengguna HP
- Tata letak ringkas satu kolom ala aplikasi pesan makanan (teks rata kiri, foto di kanan) sehingga harga dan status ketersediaan langsung terbaca saat scan QR.
- Tab kategori ramping yang tetap menempel di atas layar saat digulir.
- Filter pencarian cepat dan centang "Tersedia saja" untuk menyembunyikan menu yang habis.
- Ketuk salah satu menu untuk membuka rincian dan foto lebih besar dalam format *bottom sheet*.
- Tombol cepat kembali ke atas layar.

## Isi Proyek
- `index.html` — Struktur halaman mobile QR menu
- `style.css` — Gaya visual mobile-first (termasuk dukungan safe-area iPhone & pencegahan auto-zoom input)
- `app.js` — Logika filter kategori, pencarian, dan *bottom sheet* detail menu
- `data-menu.js` — File data utama untuk mengubah harga, jam buka, dan status stok harian
- `favicon.svg` — Ikon tab browser monogram 3P
- `images/` — Folder penyimpanan foto menu
