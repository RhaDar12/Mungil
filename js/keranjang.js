document.addEventListener("DOMContentLoaded", function () {
  tampilkanKeranjang();

  const kodeTersimpan = ambilData(KUNCI_VOUCHER, "");
  if (kodeTersimpan) {
    document.getElementById("inputVoucher").value = kodeTersimpan;
    periksaVoucher(kodeTersimpan, false);
  }

  document.getElementById("pakaiVoucher").addEventListener("click", function () {
    periksaVoucher(document.getElementById("inputVoucher").value, true);
  });

  document.getElementById("inputVoucher").addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      periksaVoucher(this.value, true);
    }
  });

  $("#daftarKeranjang").on("click", ".ubah-jumlah", function () {
    ubahJumlah(Number($(this).data("urutan")), Number($(this).data("arah")));
  });

  $("#daftarKeranjang").on("click", ".hapus", function () {
    const urutan = Number($(this).data("urutan"));
    $(this).closest(".baris-keranjang").slideUp(250, function () {
      hapusBarang(urutan);
    });
  });
});

function tampilkanKeranjang() {
  const hasil = hitungKeranjang();
  const kosong = hasil.item.length === 0;

  document.getElementById("keranjangKosong").classList.toggle("tersembunyi", !kosong);
  document.getElementById("isiKeranjang").classList.toggle("tersembunyi", kosong);
  if (kosong) return;

  const wadah = document.getElementById("daftarKeranjang");
  wadah.innerHTML = "";

  hasil.item.forEach(function (item, urutan) {
    const produk = cariProduk(item.id);
    const kategori = cariKategori(produk.kategori);
    const batas = sisaStok(produk.id) - jumlahDiKeranjang(produk.id) + item.jumlah;

    const baris = document.createElement("div");
    baris.className = "baris-keranjang";
    baris.innerHTML =
      '<div class="bk-gambar" style="background:' + kategori.warna + '">' + fotoProduk(produk) + "</div>" +
      '<div class="bk-info">' +
        "<h3>" + produk.nama + "</h3>" +
        "<p>Varian: " + item.varian + ", " + formatRupiah(produk.harga) + " per barang</p>" +
        '<button type="button" class="hapus" data-urutan="' + urutan + '">Hapus</button>' +
      "</div>" +
      '<div class="penghitung">' +
        '<button type="button" class="ubah-jumlah" data-urutan="' + urutan + '" data-arah="-1" aria-label="Kurangi"' + (item.jumlah <= 1 ? " disabled" : "") + ">&minus;</button>" +
        "<span>" + item.jumlah + "</span>" +
        '<button type="button" class="ubah-jumlah" data-urutan="' + urutan + '" data-arah="1" aria-label="Tambah"' + (item.jumlah >= batas ? " disabled" : "") + ">+</button>" +
      "</div>" +
      '<div class="bk-total">' + formatRupiah(produk.harga * item.jumlah) + "</div>";
    wadah.appendChild(baris);
  });

  document.getElementById("jumlahJenis").textContent = "(" + hasil.item.length + ")";
  perbaruiRingkasan();
}

function perbaruiRingkasan() {
  const hasil = hitungKeranjang();
  const total = hasil.subtotal - hasil.diskon;

  document.getElementById("rkJumlah").textContent = hasil.jumlahBarang + " barang";
  document.getElementById("rkSubtotal").textContent = formatRupiah(hasil.subtotal);
  document.getElementById("rkDiskon").textContent = hasil.diskon > 0 ? "-" + formatRupiah(hasil.diskon) : "Rp0";
  document.getElementById("rkTotal").textContent = formatRupiah(total);

  const kurang = BATAS_GRATIS_ONGKIR - total;
  document.getElementById("catatanOngkir").textContent = kurang > 0
    ? "Belanja " + formatRupiah(kurang) + " lagi untuk gratis ongkir Reguler."
    : "Belanjaanmu sudah dapat gratis ongkir Reguler.";

  perbaruiBadgeKeranjang();
}

function ubahJumlah(urutan, arah) {
  const keranjang = ambilKeranjang();
  const item = keranjang[urutan];
  const batas = sisaStok(item.id) - jumlahDiKeranjang(item.id) + item.jumlah;
  const jumlahBaru = item.jumlah + arah;

  if (jumlahBaru < 1) return;
  if (jumlahBaru > batas) {
    tampilkanToast("Stok tersisa hanya " + batas + ".", "gagal");
    return;
  }

  item.jumlah = jumlahBaru;
  simpanData(KUNCI_KERANJANG, keranjang);
  tampilkanKeranjang();
  periksaVoucher(ambilData(KUNCI_VOUCHER, ""), false);
}

function hapusBarang(urutan) {
  const keranjang = ambilKeranjang();
  const terhapus = keranjang.splice(urutan, 1)[0];
  simpanData(KUNCI_KERANJANG, keranjang);
  tampilkanToast(cariProduk(terhapus.id).nama + " dihapus dari keranjang.");
  tampilkanKeranjang();
  perbaruiBadgeKeranjang();
  periksaVoucher(ambilData(KUNCI_VOUCHER, ""), false);
}

function periksaVoucher(kodeMasuk, dariTombol) {
  const kode = String(kodeMasuk).trim().toUpperCase();
  const pesan = document.getElementById("pesanVoucher");
  const subtotal = hitungKeranjang().subtotal;

  pesan.className = "pesan-voucher";

  if (kode === "") {
    simpanData(KUNCI_VOUCHER, "");
    pesan.textContent = dariTombol ? "Voucher dilepas." : "";
  } else if (!KODE_VOUCHER[kode]) {
    simpanData(KUNCI_VOUCHER, "");
    pesan.textContent = "Kode " + kode + " tidak dikenal.";
    pesan.classList.add("gagal");
  } else if (subtotal < KODE_VOUCHER[kode].minimal) {
    simpanData(KUNCI_VOUCHER, kode);
    pesan.textContent = kode + " butuh belanja minimal " + formatRupiah(KODE_VOUCHER[kode].minimal) + ".";
    pesan.classList.add("gagal");
  } else {
    simpanData(KUNCI_VOUCHER, kode);
    pesan.textContent = kode + " dipakai. " + KODE_VOUCHER[kode].keterangan + ".";
    pesan.classList.add("ok");
  }

  document.getElementById("inputVoucher").value = kode;
  perbaruiRingkasan();
}
