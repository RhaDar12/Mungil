const KATEGORI = [
  { id: "pakaian", nama: "Pakaian", ringkas: "Baju, celana, dan setelan berbahan katun lembut.", warna: "#fde1ea" },
  { id: "popok", nama: "Popok", ringkas: "Popok sekali pakai dan popok kain yang ramah kulit.", warna: "#dcecfb" },
  { id: "makan", nama: "Makan & Minum", ringkas: "Botol susu, piring, sendok, dan perlengkapan MPASI.", warna: "#fff1c9" },
  { id: "mandi", nama: "Mandi & Perawatan", ringkas: "Sabun, sampo, minyak bayi, dan bak mandi.", warna: "#d9f2ee" },
  { id: "mainan", nama: "Mainan", ringkas: "Mainan edukatif yang aman untuk usia dini.", warna: "#ece3fb" }
];

const DATA_PRODUK = [
  {
    id: "p01", gambar: "img/produk/p01.jpg",
    nama: "Setelan Katun Bayi Motif Awan", kategori: "pakaian", merek: "Lembut Kids",
    harga: 89000, hargaAwal: 109000, stok: 24, usia: "0 sampai 6 bulan", terlaris: true,
    varian: ["Newborn", "3 bulan", "6 bulan"],
    deskripsi: "Setelan atasan dan celana panjang dari katun combed 30s yang menyerap keringat. Kancing depan memudahkan saat mengganti baju."
  },
  {
    id: "p02", gambar: "img/produk/p02.jpg",
    nama: "Jumper Rajut Lengan Panjang", kategori: "pakaian", merek: "Lembut Kids",
    harga: 129000, hargaAwal: 0, stok: 12, usia: "6 sampai 12 bulan", terlaris: false,
    varian: ["6 bulan", "9 bulan", "12 bulan"],
    deskripsi: "Jumper rajut hangat dengan resleting di bagian kaki. Cocok untuk tidur malam atau bepergian."
  },
  {
    id: "p03", gambar: "img/produk/p03.jpg",
    nama: "Kaus Kaki Bayi Isi 5", kategori: "pakaian", merek: "Mini Step",
    harga: 45000, hargaAwal: 0, stok: 40, usia: "0 sampai 12 bulan", terlaris: false,
    varian: ["Warna netral", "Warna cerah"],
    deskripsi: "Lima pasang kaus kaki dengan karet anti lepas yang tidak menekan pergelangan kaki."
  },
  {
    id: "p04", gambar: "img/produk/p04.jpg",
    nama: "Popok Celana Ukuran M Isi 34", kategori: "popok", merek: "Kering Ceria",
    harga: 98000, hargaAwal: 115000, stok: 30, usia: "6 sampai 11 kg", terlaris: true,
    varian: ["M isi 34"],
    deskripsi: "Popok celana dengan lapisan penyerap hingga 12 jam dan pinggang elastis yang mudah dipakai."
  },
  {
    id: "p05", gambar: "img/produk/p05.jpg",
    nama: "Popok Kain Clodi Set 3", kategori: "popok", merek: "Bumi Bayi",
    harga: 165000, hargaAwal: 0, stok: 10, usia: "3 sampai 15 kg", terlaris: false,
    varian: ["Motif hewan", "Motif polos"],
    deskripsi: "Tiga popok kain yang bisa dicuci ulang, dilengkapi insert microfiber. Hemat dan ramah lingkungan."
  },
  {
    id: "p06", gambar: "img/produk/p06.jpg",
    nama: "Botol Susu Anti Kolik 240 ml", kategori: "makan", merek: "Pigeon",
    harga: 119000, hargaAwal: 139000, stok: 18, usia: "0 bulan ke atas", terlaris: true,
    varian: ["Satu botol", "Isi dua"],
    deskripsi: "Botol dengan katup udara yang mengurangi perut kembung. Bebas BPA dan aman dipanaskan."
  },
  {
    id: "p07", gambar: "img/produk/p07.jpg",
    nama: "Set Piring dan Sendok MPASI", kategori: "makan", merek: "Makan Pintar",
    harga: 79000, hargaAwal: 0, stok: 22, usia: "6 bulan ke atas", terlaris: false,
    varian: ["Hijau sage", "Krem"],
    deskripsi: "Piring silikon dengan alas hisap supaya tidak mudah tumpah, lengkap dengan sendok lembut."
  },
  {
    id: "p08", gambar: "img/produk/p08.jpg",
    nama: "Sabun dan Sampo Bayi 2 in 1", kategori: "mandi", merek: "Goongbe",
    harga: 52000, hargaAwal: 0, stok: 35, usia: "0 bulan ke atas", terlaris: true,
    varian: ["200 ml", "400 ml"],
    deskripsi: "Formula lembut tanpa pewarna yang tidak pedih di mata, untuk rambut dan badan sekaligus."
  },
  {
    id: "p09", gambar: "img/produk/p09.jpg",
    nama: "Baby Oil Cotton Touch 300 ml", kategori: "mandi", merek: "Johnson's",
    harga: 45000, hargaAwal: 0, stok: 3, usia: "0 bulan ke atas", terlaris: false,
    varian: ["300 ml"],
    deskripsi: "Minyak bayi dengan ekstrak kapas yang membantu menjaga kulit tetap lembap. Cocok dipakai setelah mandi atau untuk pijat bayi."
  },
  {
    id: "p10", gambar: "img/produk/p10.jpg",
    nama: "Bak Mandi Lipat dengan Termometer", kategori: "mandi", merek: "Mandi Riang",
    harga: 245000, hargaAwal: 289000, stok: 6, usia: "0 sampai 24 bulan", terlaris: false,
    varian: ["Abu muda", "Biru muda"],
    deskripsi: "Bak mandi yang bisa dilipat untuk menghemat tempat, dengan penunjuk suhu air di bagian dasar."
  },
  {
    id: "p11", gambar: "img/produk/p11.jpg",
    nama: "Mainan Gigitan Silikon", kategori: "mainan", merek: "Tumbuh Ceria",
    harga: 35000, hargaAwal: 0, stok: 0, usia: "3 bulan ke atas", terlaris: false,
    varian: ["Bentuk pisang", "Bentuk bintang"],
    deskripsi: "Teether berbahan silikon food grade yang membantu meredakan gatal saat gigi tumbuh."
  },
  {
    id: "p12", gambar: "img/produk/p12.jpg",
    nama: "Buku Kain Mengenal Warna", kategori: "mainan", merek: "Tumbuh Ceria",
    harga: 69000, hargaAwal: 0, stok: 14, usia: "0 bulan ke atas", terlaris: true,
    varian: ["Edisi hewan", "Edisi buah"],
    deskripsi: "Buku kain berbunyi kresek dengan gambar kontras tinggi untuk melatih penglihatan bayi."
  }
];

const KODE_VOUCHER = {
  MUNGIL10: { persen: 10, minimal: 0, keterangan: "Diskon 10% untuk semua belanja" },
  BUNDA20: { persen: 20, minimal: 300000, keterangan: "Diskon 20% untuk belanja minimal Rp300.000" }
};

const PENGIRIMAN = {
  reguler: { nama: "Reguler", estimasi: "3 sampai 5 hari", biaya: 15000 },
  express: { nama: "Express", estimasi: "1 sampai 2 hari", biaya: 30000 },
  ambil: { nama: "Ambil di toko", estimasi: "Hari ini", biaya: 0 }
};

const BATAS_GRATIS_ONGKIR = 250000;
