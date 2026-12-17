// =========================================================================
// FILE DATA DAFTAR MENU - PECEL LELE 3 PUTRA
// Cukup edit file ini untuk mengubah harga, jam buka, atau status stok.
// =========================================================================

// 1. INFORMASI DASAR WARUNG
const INFO_WARUNG = {
  nama: "Pecel Lele 3 Putra",
  slogan: "Pecel Ayam, Pecel Lele, Mie & Aneka Minuman",
  jamBuka: "11.00 – 22.00 WIB",
  areaSingkat: "Labuhan Ratu, Kedaton",
  alamat: "Jl. Dakwah No.8, Labuhan Ratu, Kec. Kedaton, Kota Bandar Lampung",
  caraPesan: "Silakan pilih menu di bawah, lalu sampaikan pesanan langsung kepada penjual.",
  kontakPesanan: "0821 7634 4537",
  linkGoogleMaps: "https://www.google.com/maps/search/?api=1&query=Pecel+Lele+3+Putra+Jl.+Dakwah+No.8+Labuhan+Ratu+Kedaton+Bandar+Lampung",
  metodeBayar: ["Tunai", "QRIS"]
};

// 2. DAFTAR KATEGORI MENU
const KATEGORI_MENU = [
  { id: "makanan", nama: "Makanan" },
  { id: "minuman", nama: "Minuman" }
];

// 3. DAFTAR MENU & HARGA
// Panduan cepat:
// - tersedia : ubah ke false jika menu sedang habis hari ini (otomatis diberi tanda "Habis")
// - terlaris : ubah ke true untuk menampilkan label "Favorit"
// - harga    : tulis angka tanpa titik/Rp (contoh: 18000 -> Rp 18.000)
// - gambar   : sesuaikan nama & ekstensi file (.jpg / .png / .webp) dengan isi folder images/

const DAFTAR_MENU = [
  // --- KATEGORI: MAKANAN ---
  {
    id: "mkn-pecel-ayam",
    kategori: "makanan",
    nama: "Pecel Ayam",
    deskripsi: "Ayam bumbu gurih disajikan dengan nasi, sambal, dan lalapan segar.",
    harga: 21000,
    gambar: "images/ayam.jpg",
    tersedia: true,
    terlaris: true,
    varian: ["Goreng", "Bakar"]
  },
  {
    id: "mkn-pecel-lele",
    kategori: "makanan",
    nama: "Pecel Lele",
    deskripsi: "Lele segar digoreng garing atau dibakar, lengkap dengan nasi, sambal, dan lalapan.",
    harga: 18000,
    gambar: "images/lele.jpg",
    tersedia: true,
    terlaris: true,
    varian: ["Goreng", "Bakar"]
  },
  {
    id: "mkn-mie",
    kategori: "makanan",
    nama: "Mie Goreng / Rebus",
    deskripsi: "Mie instan hangat dimasak sesuai selera, pilihan goreng atau kuah rebus.",
    harga: 10000,
    gambar: "images/mie.jpg",
    tersedia: true,
    terlaris: false,
    varian: ["Goreng", "Rebus"]
  },

  // --- KATEGORI: MINUMAN ---
  {
    id: "mnm-kopi",
    kategori: "minuman",
    nama: "Kopi Hitam / Kopi Susu",
    deskripsi: "Pilihan kopi hitam seduh hangat atau kopi susu manis.",
    harga: 5000,
    gambar: "images/kopi.jpg",
    tersedia: true,
    terlaris: false,
    varian: [
      { nama: "Kopi Hitam", harga: 5000 },
      { nama: "Kopi Susu", harga: 6000 }
    ]
  },
  {
    id: "mnm-teh",
    kategori: "minuman",
    nama: "Teh Panas / Dingin",
    deskripsi: "Teh manis segar dengan pilihan disajikan panas atau dingin.",
    harga: 5000,
    gambar: "images/es-teh.jpg",
    tersedia: true,
    terlaris: true,
    varian: ["Panas", "Dingin"]
  },
  {
    id: "mnm-nutrisari",
    kategori: "minuman",
    nama: "Nutrisari",
    deskripsi: "Minuman segar rasa buah Nutrisari.",
    harga: 6000,
    gambar: "images/nutrisari.jpg",
    tersedia: true,
    terlaris: false,
    varian: ["Dingin", "Panas"]
  },
  {
    id: "mnm-extrajoss-susu",
    kategori: "minuman",
    nama: "Extra Joss Susu",
    deskripsi: "Perpaduan segar Extra Joss dengan susu kental manis dingin.",
    harga: 6000,
    gambar: "images/extrajoss-susu.jpg",
    tersedia: true,
    terlaris: false,
    varian: []
  },
  {
    id: "mnm-jeruk-peras",
    kategori: "minuman",
    nama: "Jeruk Peras",
    deskripsi: "Perasan jeruk murni segar, tersedia pilihan dingin atau hangat.",
    harga: 7000,
    gambar: "images/es-jeruk.jpg",
    tersedia: true,
    terlaris: false,
    varian: ["Dingin", "Hangat"]
  }
];
