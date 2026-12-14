# Mungil, Toko Perlengkapan Bayi

Aplikasi web toko online perlengkapan bayi untuk tugas **UAS Pemrograman Web 1, Paket D**.
Tema absen 24: **Digital Store & Order Management**, studi kasus **toko perlengkapan bayi**.

[**Lihat Demo**](https://rhadar12.github.io/mungil/)

![Beranda Mungil](docs/beranda.jpg)

| | |
| --- | --- |
| Nama | Rhafa Darma Nakaula |
| NIM | 241091700657 |
| Kelas | 05SISP009 |
| Program Studi | Sistem Informasi, Universitas Pamulang Kampus Serang |
| Teknologi | HTML5, CSS3, JavaScript, jQuery 3.7.1, LocalStorage |

## Fitur utama

| No | Fitur | Halaman | Isi |
| --- | --- | --- | --- |
| 1 | Katalog produk | `katalog.html` | 12 produk dengan pencarian, pengurutan harga atau nama, dan popup detail berisi varian, usia, merek, serta sisa stok. |
| 2 | Kategori kebutuhan bayi | `index.html`, `katalog.html` | 5 kategori (Pakaian, Popok, Makan & Minum, Mandi & Perawatan, Mainan). Filter kategori memakai jQuery dengan animasi fade. |
| 3 | Keranjang belanja | `keranjang.html` | Ubah jumlah barang (dibatasi stok), hapus barang, voucher diskon, dan info kekurangan untuk gratis ongkir. |
| 4 | Pemesanan produk | `checkout.html` | Form data penerima dengan validasi, pilihan pengiriman dan pembayaran, perhitungan ongkir, dan kode pesanan. |
| 5 | Riwayat dan pembatalan pesanan | `pesanan.html` | Daftar pesanan, filter status, detail pesanan, dan pembatalan dengan konfirmasi. Stok kembali setelah dibatalkan. |

Setiap produk punya foto sendiri. Jika foto tidak tersedia, kartu produk otomatis memakai ilustrasi SVG per kategori.

Fitur pendukung: hitungan barang di navbar, statistik toko di beranda, voucher yang bisa disalin dari beranda, FAQ, dan tampilan responsif untuk HP.

### Kode voucher

| Kode | Potongan | Syarat |
| --- | --- | --- |
| `MUNGIL10` | 10% | Semua belanja |
| `BUNDA20` | 20% | Belanja minimal Rp300.000 |

Ongkir Reguler gratis jika total setelah diskon mencapai Rp250.000. Pilihan Ambil di toko selalu gratis.

## Pemenuhan ketentuan UAS

| Ketentuan | Implementasi |
| --- | --- |
| Minimal 3 halaman HTML terhubung | 5 halaman: `index`, `katalog`, `keranjang`, `checkout`, `pesanan`, dihubungkan lewat navbar yang sama. |
| Minimal 5 fitur utama | Lihat tabel fitur di atas. |
| HTML5 dan semantic HTML | `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `form`, `label`, `address`. |
| CSS responsif | CSS Grid, Flexbox, variabel CSS, dan `@media` untuk lebar 1100px, 960px, 760px, dan 420px. |
| JavaScript: function | Semua logika dibagi ke fungsi, misalnya `hitungKeranjang()`, `validasi()`, `hitungOngkir()`. |
| JavaScript: selection | `if / else if / else` di `validasi()` dan `periksaVoucher()`, `switch` di `saringProduk()` untuk pengurutan. |
| JavaScript: looping | `for`, `for...of`, `for...in`, `forEach`, dan looping bersarang di `hitungTerjual()`. |
| JavaScript: object | Data produk berupa array of object, `KODE_VOUCHER` dan `PENGIRIMAN` berupa object, pesanan disimpan sebagai object. |
| DOM dan EventListener | `createElement`, `innerHTML`, `classList`, serta event `click`, `input`, `change`, `submit`, `keydown`. |
| jQuery | Filter kategori (`fadeOut`, `fadeIn`), FAQ (`slideUp`, `slideDown`), hapus barang keranjang (`slideUp`), detail dan konfirmasi pesanan (`slideToggle`). |
| Validasi form | Checkout: nama, nomor HP, email, alamat, kota, kode pos, pengiriman, pembayaran, dan persetujuan. |
| LocalStorage | Kunci `mungil_keranjang`, `mungil_pesanan`, `mungil_voucher`. |

## Tangkapan layar

| Katalog | Detail produk |
| --- | --- |
| ![Katalog](docs/katalog.jpg) | ![Detail produk](docs/detail-produk.jpg) |

| Keranjang | Checkout |
| --- | --- |
| ![Keranjang](docs/keranjang.jpg) | ![Checkout](docs/checkout.jpg) |

| Pesanan saya | Tampilan HP |
| --- | --- |
| ![Pesanan](docs/pesanan.jpg) | ![Tampilan HP](docs/mobile.jpg) |

## Struktur folder

```
mungil/
  index.html        Beranda: voucher, statistik, kategori, produk terlaris, FAQ
  katalog.html      Katalog: pencarian, filter kategori, urutan, detail produk
  keranjang.html    Keranjang: jumlah barang, hapus, voucher, ringkasan
  checkout.html     Checkout: form penerima, pengiriman, pembayaran
  pesanan.html      Pesanan saya: riwayat, detail, pembatalan
  css/style.css     Seluruh gaya dan aturan responsif
  js/data.js        Data kategori, produk, voucher, dan pengiriman
  js/app.js         Fungsi bersama: LocalStorage, stok, keranjang, kartu produk
  js/beranda.js     Logika halaman beranda
  js/katalog.js     Logika katalog dan popup detail
  js/keranjang.js   Logika keranjang dan voucher
  js/checkout.js    Validasi form dan pembuatan pesanan
  js/pesanan.js     Riwayat dan pembatalan pesanan
  img/produk/       Foto 12 produk (persegi 640 piksel)
  docs/             Tangkapan layar untuk README
```

## Cara menjalankan

1. Clone repository: `git clone https://github.com/RhaDar12/mungil.git`
2. Buka `index.html` di browser. Tidak perlu instalasi atau server.

Atau buka langsung versi online di https://rhadar12.github.io/mungil/.

> Data keranjang dan pesanan tersimpan di LocalStorage browser. Untuk mengulang dari awal, buka DevTools, masuk ke tab Application, pilih Local Storage, lalu hapus data situs ini.

<sub>Dibuat untuk UAS Pemrograman Web 1, Universitas Pamulang Kampus Serang, 2026</sub>
