// =========================================================================
// FILE DATA DAFTAR MENU - PECEL LELE 3 PUTRA
// Cukup edit file ini untuk mengubah harga, jam buka, atau status stok.
// =========================================================================

// 1. INFORMASI DASAR WARUNG
const INFO_WARUNG = {
  nama: "Pecel Lele 3 Putra",
  slogan: "Aneka Goreng, Bakar, Sop & Soto — Menerima Pesanan",
  jamBuka: "11.00 – 22.00 WIB",
  areaSingkat: "Labuhan Ratu, Kedaton",
  alamat: "Jl. Dakwah No.8, Labuhan Ratu, Kec. Kedaton, Kota Bandar Lampung",
  caraPesan: "Pilih menu di bawah, lalu sampaikan pesanan langsung kepada penjual.",
  kontakPesanan: "", // Opsional: isi nomor HP jika ingin ditampilkan di footer untuk pesanan acara
  linkGoogleMaps: "https://www.google.com/maps/search/?api=1&query=Pecel+Lele+3+Putra+Jl.+Dakwah+No.8+Labuhan+Ratu+Kedaton+Bandar+Lampung",
  metodeBayar: ["Tunai", "QRIS"]
};

// 2. DAFTAR KATEGORI MENU
const KATEGORI_MENU = [
  { id: "lauk-utama", nama: "Lauk Goreng / Bakar" },
  { id: "sop-soto", nama: "Sop & Soto" },
  { id: "pelengkap", nama: "Pelengkap & Sayur" },
  { id: "nasi-minuman", nama: "Nasi & Minuman" }
];

// 3. DAFTAR MENU & HARGA
// Panduan cepat:
// - tersedia : ubah ke false jika menu sedang habis hari ini (otomatis diberi tanda "Habis")
// - terlaris : ubah ke true untuk menampilkan label "Favorit"
// - harga    : tulis angka tanpa titik/Rp (contoh: 15000 -> Rp 15.000)
// - varian   : bisa berupa teks biasa ["Goreng", "Bakar"] jika harganya sama,
//              ATAU [{ nama: "Goreng", harga: 15000 }, { nama: "Bakar", harga: 17000 }] jika harganya berbeda.

const DAFTAR_MENU = [
  // --- KATEGORI: LAUK GORENG / BAKAR ---
  {
    id: "lauk-ayam",
    kategori: "lauk-utama",
    nama: "Ayam Goreng / Bakar",
    deskripsi: "Ayam bumbu gurih disajikan dengan sambal dan lalapan segar.",
    harga: 18000,
    gambar: "images/ayam.webp",
    tersedia: true,
    terlaris: true,
    varian: ["Goreng", "Bakar", "Paha / Dada"]
  },
  {
    id: "lauk-bebek",
    kategori: "lauk-utama",
    nama: "Bebek Goreng / Bakar",
    deskripsi: "Bebek empuk berbumbu meresap, lengkap dengan sambal dan lalapan.",
    harga: 28000,
    gambar: "images/bebek.webp",
    tersedia: true,
    terlaris: true,
    varian: ["Goreng", "Bakar"]
  },
  {
    id: "lauk-lele",
    kategori: "lauk-utama",
    nama: "Lele Goreng / Bakar",
    deskripsi: "Lele segar digoreng garing atau dibakar bumbu kecap, lengkap sambal & lalapan.",
    harga: 15000,
    gambar: "images/lele.webp",
    tersedia: true,
    terlaris: true,
    varian: ["Goreng", "Bakar"]
  },
  {
    id: "lauk-ikan-mas",
    kategori: "lauk-utama",
    nama: "Ikan Mas Goreng / Bakar",
    deskripsi: "Ikan mas segar dengan pilihan goreng kering atau bakar, lengkap sambal & lalapan.",
    harga: 22000,
    gambar: "images/ikan-mas.webp",
    tersedia: true,
    terlaris: false,
    varian: ["Goreng", "Bakar"]
  },
  {
    id: "lauk-nila",
    kategori: "lauk-utama",
    nama: "Nila Goreng / Bakar",
    deskripsi: "Ikan nila segar goreng garing atau bakar gurih, lengkap sambal & lalapan.",
    harga: 22000,
    gambar: "images/nila.webp",
    tersedia: true,
    terlaris: false,
    varian: ["Goreng", "Bakar"]
  },
  {
    id: "lauk-bawal",
    kategori: "lauk-utama",
    nama: "Bawal Goreng / Bakar",
    deskripsi: "Ikan bawal berdaging lembut, disajikan dengan sambal dan lalapan segar.",
    harga: 23000,
    gambar: "images/bawal.webp",
    tersedia: true,
    terlaris: false,
    varian: ["Goreng", "Bakar"]
  },
  {
    id: "lauk-burung-dara",
    kategori: "lauk-utama",
    nama: "Burung Dara Goreng / Bakar",
    deskripsi: "Burung dara empuk bumbu rempah pilihan, lengkap dengan sambal & lalapan.",
    harga: 25000,
    gambar: "images/burung-dara.webp",
    tersedia: true,
    terlaris: false,
    varian: ["Goreng", "Bakar"]
  },

  // --- KATEGORI: SOP & SOTO ---
  {
    id: "kuah-sop-iga",
    kategori: "sop-soto",
    nama: "Sop Iga",
    deskripsi: "Iga sapi empuk dengan kuah kaldu hangat gurih dan taburan bawang goreng.",
    harga: 30000,
    gambar: "images/sop-iga.webp",
    tersedia: true,
    terlaris: true,
    varian: []
  },
  {
    id: "kuah-sop-buntut",
    kategori: "sop-soto",
    nama: "Sop Buntut",
    deskripsi: "Potongan buntut sapi lembut dalam kuah sop rempah segar.",
    harga: 35000,
    gambar: "images/sop-buntut.webp",
    tersedia: true,
    terlaris: false,
    varian: []
  },
  {
    id: "kuah-soto-ayam",
    kategori: "sop-soto",
    nama: "Soto Ayam",
    deskripsi: "Soto ayam kuah gurih dengan suwiran ayam, soun, dan jeruk nipis.",
    harga: 16000,
    gambar: "images/soto-ayam.webp",
    tersedia: true,
    terlaris: false,
    varian: []
  },
  {
    id: "kuah-soto-babat",
    kategori: "sop-soto",
    nama: "Soto Babat",
    deskripsi: "Soto hangat dengan isian babat sapi empuk berbumbu rempah.",
    harga: 20000,
    gambar: "images/soto-babat.webp",
    tersedia: true,
    terlaris: false,
    varian: []
  },
  {
    id: "kuah-soto-daging",
    kategori: "sop-soto",
    nama: "Soto Daging",
    deskripsi: "Soto daging sapi empuk dengan kuah kaldu gurih dan pelengkap sambal.",
    harga: 22000,
    gambar: "images/soto-daging.webp",
    tersedia: true,
    terlaris: false,
    varian: []
  },

  // --- KATEGORI: PELENGKAP & SAYUR ---
  {
    id: "plg-ati-ampela",
    kategori: "pelengkap",
    nama: "Ati Ampela",
    deskripsi: "Ati ampela ungkep bumbu kuning, tersedia goreng atau bakar.",
    harga: 6000,
    gambar: "images/ati-ampela.webp",
    tersedia: true,
    terlaris: false,
    varian: ["Goreng", "Bakar"]
  },
  {
    id: "plg-tempe-tahu",
    kategori: "pelengkap",
    nama: "Tempe / Tahu",
    deskripsi: "Potongan tempe atau tahu goreng bumbu gurih.",
    harga: 3000,
    gambar: "images/tempe-tahu.webp",
    tersedia: true,
    terlaris: false,
    varian: ["Tempe", "Tahu"]
  },
  {
    id: "plg-terong-pete",
    kategori: "pelengkap",
    nama: "Terong / Pete",
    deskripsi: "Pilihan terong goreng lembut atau pete goreng/bakar pelengkap sambal.",
    harga: 8000,
    gambar: "images/terong-pete.webp",
    tersedia: true,
    terlaris: false,
    varian: ["Terong Goreng", "Pete Goreng", "Pete Bakar"]
  },
  {
    id: "plg-cah-kangkung",
    kategori: "pelengkap",
    nama: "Cah Kangkung",
    deskripsi: "Tumis kangkung segar bumbu bawang putih dan saus tiram.",
    harga: 10000,
    gambar: "images/cah-kangkung.webp",
    tersedia: true,
    terlaris: true,
    varian: ["Original", "Pedas"]
  },

  // --- KATEGORI: NASI & MINUMAN ---
  {
    id: "tmb-nasi-putih",
    kategori: "nasi-minuman",
    nama: "Nasi Putih / Uduk",
    deskripsi: "1 porsi nasi hangat.",
    harga: 5000,
    gambar: "images/nasi-putih.webp",
    tersedia: true,
    terlaris: false,
    varian: ["Nasi Putih", "Nasi Uduk"]
  },
  {
    id: "mnm-teh",
    kategori: "nasi-minuman",
    nama: "Teh Manis",
    deskripsi: "Pilihan es teh manis segar atau teh manis hangat.",
    harga: 5000,
    gambar: "images/es-teh.webp",
    tersedia: true,
    terlaris: false,
    varian: ["Es", "Hangat"]
  },
  {
    id: "mnm-jeruk",
    kategori: "nasi-minuman",
    nama: "Jeruk Peras",
    deskripsi: "Perasan jeruk murni segar.",
    harga: 7000,
    gambar: "images/es-jeruk.webp",
    tersedia: true,
    terlaris: false,
    varian: ["Es", "Hangat"]
  }
];
